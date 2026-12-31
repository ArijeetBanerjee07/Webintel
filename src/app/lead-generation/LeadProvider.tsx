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
const VALID_CRM_PROVIDERS: CrmProvider[] = ["HubSpot", "Salesforce", "Pipedrive"];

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

export function LeadsProvider({ children }: { children: React.ReactNode }) {
  const [leads, setLeads] = useState<Lead[]>(LEADS);
  const [lists, setLists] = useState<string[]>(INITIAL_LISTS);
  const [activeList, setActiveList] = useState<string>(INITIAL_LISTS[0]);
  const [savedIds, setSavedIds] = useState<string[]>(["LD-901", "LD-902"]);
  const [crmProvider, setCrmProvider] = useState<CrmProvider>("HubSpot");
  const [crmStatusById, setCrmStatusById] = useState<Record<string, CrmStatus>>({});
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [syncingCrm, setSyncingCrm] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const toastTimerRef = useRef<number | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    setError(null);

    let parsed: Partial<PersistedState> | null = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        parsed = JSON.parse(raw) as Partial<PersistedState>;
      }
    } catch {
      parsed = null;
    }

    try {
      const apiLeads = await fetchLeads();
      const mergedLeads = parsed?.leads?.length
        ? apiLeads.map((apiLead) => {
            const localMatch = parsed?.leads?.find((l) => l.id === apiLead.id);
            return localMatch
              ? {
                  ...apiLead,
                  listName: localMatch.listName || apiLead.listName,
                  owner: localMatch.owner ?? apiLead.owner,
                  notes: localMatch.notes ?? apiLead.notes,
                }
              : apiLead;
          })
        : apiLeads;

      setLeads(mergedLeads);

      if (parsed?.lists?.length) {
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
      if (parsed?.crmProvider && VALID_CRM_PROVIDERS.includes(parsed.crmProvider)) {
        setCrmProvider(parsed.crmProvider);
      }
      if (parsed?.crmStatusById && typeof parsed.crmStatusById === "object") {
        setCrmStatusById(parsed.crmStatusById);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load leads");
    } finally {
      setLoading(false);
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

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
      // Ignore quota / storage errors
    }
  }, [hydrated, leads, lists, activeList, savedIds, crmProvider, crmStatusById]);

  const toggleSave = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        notify(exists ? "Removed from saved leads" : "Saved to lead list");
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [notify]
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
        setCrmStatusById((prev) => {
          const next = { ...prev };
          result.syncedIds.forEach((id) => {
            next[id] = "Synced";
          });
          return next;
        });
        notify(`Synced ${result.syncedIds.length} lead(s) to ${result.provider}`);
      } catch (err) {
        setCrmStatusById((prev) => {
          const next = { ...prev };
          uniqueIds.forEach((id) => {
            if (next[id] === "Queued") next[id] = "Not Pushed";
          });
          return next;
        });
        notify(err instanceof Error ? err.message : "CRM sync failed");
      } finally {
        setSyncingCrm(false);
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
    setSavedIds(["LD-901", "LD-902"]);
    setCrmProvider("HubSpot");
    setCrmStatusById({});
    setQuery("");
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
      refreshLeads: loadInitialData,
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
      loadInitialData,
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
