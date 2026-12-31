import { CrmProvider, LEADS, Lead, LeadType } from "./leadData";

const API_BASE = "/api/lead-generation";
const DEFAULT_TIMEOUT_MS = 8000;

export interface FetchLeadsParams {
  type?: LeadType;
  q?: string;
  listName?: string;
  minFit?: number;
  signal?: AbortSignal;
}

export interface CrmSyncRequest {
  leadIds: string[];
  provider: CrmProvider;
}

export interface CrmSyncResponse {
  syncedIds: string[];
  provider: CrmProvider;
  syncedAt: string;
}

export interface UpdateLeadMetaRequest {
  leadId: string;
  listName?: string;
  owner?: string;
  notes?: string;
}

export class LeadsServiceError extends Error {
  status?: number;
  constructor(message: string, status?: number) {
    super(message);
    this.name = "LeadsServiceError";
    this.status = status;
  }
}

async function fetchWithTimeout(
  input: string,
  init: RequestInit & { timeoutMs?: number } = {}
): Promise<Response> {
  const { timeoutMs = DEFAULT_TIMEOUT_MS, signal, ...rest } = init;
  const controller = new AbortController();

  const onAbort = () => controller.abort();
  signal?.addEventListener("abort", onAbort, { once: true });
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(input, { ...rest, signal: controller.signal, cache: "no-store" });
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}

async function parseErrorMessage(res: Response): Promise<string> {
  try {
    const data = (await res.json()) as { error?: string; message?: string };
    return data.error || data.message || `Request failed (${res.status})`;
  } catch {
    return `Request failed (${res.status})`;
  }
}

function filterMockLeads(params: FetchLeadsParams): Lead[] {
  const q = params.q?.trim().toLowerCase() ?? "";
  return LEADS.filter((lead) => {
    if (params.type && lead.type !== params.type) return false;
    if (params.listName && lead.listName !== params.listName) return false;
    if (typeof params.minFit === "number" && lead.fitScore < params.minFit) return false;
    if (!q) return true;
    return (
      lead.company.toLowerCase().includes(q) ||
      lead.domain.toLowerCase().includes(q) ||
      lead.issue.toLowerCase().includes(q) ||
      lead.signalCode.toLowerCase().includes(q)
    );
  });
}

export async function fetchLeads(params: FetchLeadsParams = {}): Promise<Lead[]> {
  const search = new URLSearchParams();
  if (params.type) search.set("type", params.type);
  if (params.q?.trim()) search.set("q", params.q.trim());
  if (params.listName) search.set("listName", params.listName);
  if (typeof params.minFit === "number") search.set("minFit", String(params.minFit));

  const queryString = search.toString();
  const url = queryString ? `${API_BASE}/leads?${queryString}` : `${API_BASE}/leads`;

  try {
    const res = await fetchWithTimeout(url, { signal: params.signal });
    if (res.status === 404) {
      // No backend route wired yet; fall back cleanly to seed data.
      return filterMockLeads(params);
    }
    if (!res.ok) {
      throw new LeadsServiceError(await parseErrorMessage(res), res.status);
    }
    const data = (await res.json()) as { leads?: Lead[] } | Lead[];
    return Array.isArray(data) ? data : data.leads ?? [];
  } catch (err) {
    if (err instanceof LeadsServiceError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      if (params.signal?.aborted) throw err;
      throw new LeadsServiceError("Leads request timed out", 408);
    }
    return filterMockLeads(params);
  }
}

export async function updateLeadMeta(payload: UpdateLeadMetaRequest): Promise<void> {
  try {
    const res = await fetchWithTimeout(`${API_BASE}/leads/${encodeURIComponent(payload.leadId)}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.status === 404) return;
    if (!res.ok) {
      throw new LeadsServiceError(await parseErrorMessage(res), res.status);
    }
  } catch (err) {
    if (err instanceof LeadsServiceError) throw err;
    // Keep optimistic localStorage edits working before backend routes exist.
  }
}

export async function createLeadListApi(name: string): Promise<string> {
  const clean = name.trim();
  try {
    const res = await fetchWithTimeout(`${API_BASE}/lists`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: clean }),
    });
    if (res.status === 404) return clean;
    if (!res.ok) {
      throw new LeadsServiceError(await parseErrorMessage(res), res.status);
    }
    const data = (await res.json()) as { name?: string };
    return data.name ?? clean;
  } catch (err) {
    if (err instanceof LeadsServiceError) throw err;
    return clean;
  }
}

export async function pushLeadsToCrm(payload: CrmSyncRequest): Promise<CrmSyncResponse> {
  const uniqueIds = Array.from(new Set(payload.leadIds));
  if (!uniqueIds.length) {
    return {
      syncedIds: [],
      provider: payload.provider,
      syncedAt: new Date().toISOString(),
    };
  }

  try {
    const res = await fetchWithTimeout(`${API_BASE}/crm/sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ leadIds: uniqueIds, provider: payload.provider }),
    });
    if (res.status === 404) {
      return {
        syncedIds: uniqueIds,
        provider: payload.provider,
        syncedAt: new Date().toISOString(),
      };
    }
    if (!res.ok) {
      throw new LeadsServiceError(await parseErrorMessage(res), res.status);
    }
    const data = (await res.json()) as Partial<CrmSyncResponse>;
    return {
      syncedIds: data.syncedIds ?? uniqueIds,
      provider: data.provider ?? payload.provider,
      syncedAt: data.syncedAt ?? new Date().toISOString(),
    };
  } catch (err) {
    if (err instanceof LeadsServiceError) throw err;
    throw new LeadsServiceError("Unable to reach CRM sync service");
  }
}
