"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CrmProvider,
  CrmStatus,
  INITIAL_LISTS,
  LEADS,
  Lead,
} from "./leadData";
import { fetchLeads, pushLeadsToCrm } from "./leadService";

const STORAGE_KEY = "webintel_lead_gen_v1";
const DEFAULT_SAVED_IDS = ["LD-901", "LD-902"];
const VALID_CRM_PROVIDERS: readonly CrmProvider[] = [
  "HubSpot",
  "Salesforce",
  "Pipedrive",
];

interface PersistedState {
  leads: Lead[];
  lists: string[];
  activeList: string;
  savedIds: string[];
  crmProvider: CrmProvider;
  crmStatusById: Record<string, CrmStatus>;
}

interface LeadsContextValue extends PersistedState {
  query: string;
  loading: boolean;
  syncingCrm: boolean;
  error: string | null;
  toast: string | null;
  setQuery: (q: string) => void;
  setActiveList: (name: string) => void;
  setCrmProvider: (provider: CrmProvider) => void;
  toggleSave: (id: string) => void;
  createList: (name: string) => void;
  assignList: (id: string, listName: string) => void;
  updateOwner: (id: string, owner: string) => void;
  updateNote: (id: string, notes: string) => void;
  pushCrm: (ids: string[]) => Promise<void>;
  refreshLeads: () => Promise<void>;
  resetDemoState: () => void;
}

const LeadsContext = createContext<LeadsContextValue | null>(null);

function isValidCrmProvider(value: unknown): value is CrmProvider {
  return (
    typeof value === "string" &&
    VALID_CRM_PROVIDERS.includes(value as CrmProvider)
  );
}

function isCrmStatusRecord(
  value: unknown
): value is Record<string, CrmStatus> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readPersistedState(): Partial<PersistedState> | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)
      ? (parsed as Partial<PersistedState>)
      : null;
  } catch {
    return null;
  }
}

function mergeLeads(apiLeads: Lead[], localLeads?: Lead[]): Lead[] {
  if (!localLeads?.length) return apiLeads;

  const localById = new Map<string, Lead>();
  for (const lead of localLeads) {
    localById.set(lead.id, lead);
  }

  return apiLeads.map((apiLead) => {
    const localMatch = localById.get(apiLead.id);
    if (!localMatch) return apiLead;

    return {
      ...apiLead,
      listName: localMatch.listName || apiLead.listName,
      owner: localMatch.owner ?? apiLead.owner,
      notes: localMatch.notes ?? apiLead.notes,
    };
  });
}

export function LeadsProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(LEADS);
  const [lists, setLists] = useState<string[]>(INITIAL_LISTS);
  const [activeList, setActiveList] = useState<string>(INITIAL_LISTS[0]);
  const [savedIds, setSavedIds] = useState<string[]>(DEFAULT_SAVED_IDS);
  const [crmProvider, setCrmProvider] = useState<CrmProvider>("HubSpot");
  const [crmStatusById, setCrmStatusById] = useState<Record<string, CrmStatus>>(
    {}
  );
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [syncingCrm, setSyncingCrm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const toastTimerRef = useRef<number | null>(null);
  const activeControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);
  const mountedRef = useRef(true);

  const notify = useCallback((message: string) => {
    if (!mountedRef.current) return;
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      if (mountedRef.current) {
        setToast(null);
      }
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const applyFetchedLeads = useCallback(
    async (controller: AbortController, requestId: number) => {
      const parsed = readPersistedState();

      try {
        const apiLeads = await fetchLeads({ signal: controller.signal });
        if (
          controller.signal.aborted ||
          !mountedRef.current ||
          requestId !== requestIdRef.current
        ) {
          return;
        }

        const mergedLeads = mergeLeads(apiLeads, parsed?.leads);
        setLeads(mergedLeads);

        if (Array.isArray(parsed?.lists) && parsed.lists.length > 0) {
          setLists(parsed.lists);
          const nextActive =
            parsed.activeList && parsed.lists.includes(parsed.activeList)
              ? parsed.activeList
              : parsed.lists[0];
          setActiveList(nextActive);
        }

        if (Array.isArray(parsed?.savedIds)) {
          setSavedIds(parsed.savedIds);
        }

        if (isValidCrmProvider(parsed?.crmProvider)) {
          setCrmProvider(parsed.crmProvider);
        }

        if (isCrmStatusRecord(parsed?.crmStatusById)) {
          setCrmStatusById(parsed.crmStatusById);
        }

        setError(null);
        setHydrated(true);
      } catch (err) {
        if (
          controller.signal.aborted ||
          !mountedRef.current ||
          requestId !== requestIdRef.current
        ) {
          return;
        }

        setError(err instanceof Error ? err.message : "Failed to load leads");
      } finally {
        if (
          !controller.signal.aborted &&
          mountedRef.current &&
          requestId === requestIdRef.current
        ) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    mountedRef.current = true;
    activeControllerRef.current?.abort();

    const controller = new AbortController();
    const requestId = ++requestIdRef.current;
    activeControllerRef.current = controller;

    void applyFetchedLeads(controller, requestId);

    return () => {
      mountedRef.current = false;
      controller.abort();
      if (activeControllerRef.current === controller) {
        activeControllerRef.current = null;
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
    };
  }, [applyFetchedLeads]);

  const refreshLeads = useCallback(async () => {
    activeControllerRef.current?.abort();

    const controller = new AbortController();
    const requestId = ++requestIdRef.current;
    activeControllerRef.current = controller;

    setLoading(true);
    setError(null);

    await applyFetchedLeads(controller, requestId);
  }, [applyFetchedLeads]);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = {
      leads,
      lists,
      activeList,
      savedIds,
      crmProvider,
      crmStatusById,
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
    }
  }, [hydrated, leads, lists, activeList, savedIds, crmProvider, crmStatusById]);

  const toggleSave = useCallback(
    (id: string) => {
      const exists = savedIds.includes(id);
      setSavedIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
      );
      notify(exists ? "Removed from saved leads" : "Saved to lead list");
    },
    [notify, savedIds]
  );

  const createList = useCallback(
    (name: string) => {
      const clean = name.trim();
      if (!clean) return;
      setLists((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
      setActiveList(clean);
      notify(`Created list "${clean}"`);
    },
    [notify]
  );

  const assignList = useCallback(
    (id: string, listName: string) => {
      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? { ...lead, listName } : lead))
      );
      setSavedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      notify(`Moved to ${listName}`);
    },
    [notify]
  );

  const updateOwner = useCallback((id: string, owner: string) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, owner } : lead))
    );
  }, []);

  const updateNote = useCallback((id: string, notes: string) => {
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, notes } : lead))
    );
  }, []);

  const pushCrm = useCallback(
    async (ids: string[]) => {
      const uniqueIds = Array.from(new Set(ids));
      if (!uniqueIds.length) return;

      setSyncingCrm(true);
      setCrmStatusById((prev) => {
        const next = { ...prev };
        uniqueIds.forEach((id) => {
          next[id] = "Queued";
        });
        return next;
      });

      try {
        const result = await pushLeadsToCrm({
          leadIds: uniqueIds,
          provider: crmProvider,
        });
        if (!mountedRef.current) return;

        setCrmStatusById((prev) => {
          const next = { ...prev };
          result.syncedIds.forEach((id) => {
            next[id] = "Synced";
          });
          return next;
        });
        notify(`Synced ${result.syncedIds.length} lead(s) to ${result.provider}`);
      } catch (err) {
        if (!mountedRef.current) return;

        setCrmStatusById((prev) => {
          const next = { ...prev };
          uniqueIds.forEach((id) => {
            if (next[id] === "Queued") next[id] = "Not Pushed";
          });
          return next;
        });
        notify(err instanceof Error ? err.message : "CRM sync failed");
      } finally {
        if (mountedRef.current) {
          setSyncingCrm(false);
        }
      }
    },
    [crmProvider, notify]
  );

  const resetDemoState = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setLeads(LEADS);
    setLists(INITIAL_LISTS);
    setActiveList(INITIAL_LISTS[0]);
    setSavedIds(DEFAULT_SAVED_IDS);
    setCrmProvider("HubSpot");
    setCrmStatusById({});
    setQuery("");
    setError(null);
    notify("Reset Lead Generation state");
  }, [notify]);

  const value = useMemo<LeadsContextValue>(
    () => ({
      leads,
      lists,
      activeList,
      savedIds,
      crmProvider,
      crmStatusById,
      query,
      loading,
      syncingCrm,
      error,
      toast,
      setQuery,
      setActiveList,
      setCrmProvider,
      toggleSave,
      createList,
      assignList,
      updateOwner,
      updateNote,
      pushCrm,
      refreshLeads,
      resetDemoState,
    }),
    [
      leads,
      lists,
      activeList,
      savedIds,
      crmProvider,
      crmStatusById,
      query,
      loading,
      syncingCrm,
      error,
      toast,
      toggleSave,
      createList,
      assignList,
      updateOwner,
      updateNote,
      pushCrm,
      refreshLeads,
      resetDemoState,
    ]
  );

  return (
    <LeadsContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-xl border border-emerald-500/40 bg-[#0B1410] px-4 py-2.5 text-xs font-medium text-emerald-300 shadow-lg"
        >
          {toast}
        </div>
      )}
    </LeadsContext.Provider>
  );
}

export function useLeads() {
  const ctx = useContext(LeadsContext);
  if (!ctx) {
    throw new Error("useLeads must be used inside LeadsProvider");
  }
  return ctx;
}
