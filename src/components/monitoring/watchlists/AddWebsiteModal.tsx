
"use client";


import { X, Globe, Settings2, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";
import type { Watchlist } from "@/data/monitoring/monitoringTypes";

interface AddWebsiteModalProps {
  isOpen: boolean;
  onClose: () => void;

  onAddWebsite: (website: {
  domain: string;
  urls: string[];
  schedule: "Daily" | "Weekly";

  // Alert settings
  alertSeverityThreshold: "High" | "Medium" | "Low";

  // Quiet hours settings
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;

  // Crawling settings
  maxPagesPerScan: number;
}) => void;

  editingWebsite?: Watchlist | null;
  onUpdateWebsite: (website: Watchlist) => void;
    existingWatchlists: Watchlist[];
}

export default function AddWebsiteModal({
  isOpen,
  onClose,
  onAddWebsite,
  editingWebsite,
  onUpdateWebsite,
    existingWatchlists,
}: AddWebsiteModalProps) {

  const [domain, setDomain] = useState("");
  const [urls, setUrls] = useState("");
  const [schedule, setSchedule] =
    useState<"Daily" | "Weekly">("Daily");
    const [domainError, setDomainError] = useState("");
const [urlsError, setUrlsError] = useState("");
const [alertSeverityThreshold, setAlertSeverityThreshold] =
  useState<"High" | "Medium" | "Low">("Medium");

const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
const [quietHoursStart, setQuietHoursStart] = useState("22:00");
const [quietHoursEnd, setQuietHoursEnd] = useState("08:00");

const [maxPagesPerScan, setMaxPagesPerScan] = useState(50);

const [showAdvancedSettings, setShowAdvancedSettings] = useState(false);
const [pagesError, setPagesError] = useState("");
const [quietHoursError, setQuietHoursError] = useState("");

  // Populate form when editing, reset when adding
  // Populate form when editing, reset when adding
useEffect(() => {
  setDomainError("");
  setUrlsError("");
  setPagesError("");
setQuietHoursError("");
  if (editingWebsite) {
    setDomain(editingWebsite.domain);
    setUrls(editingWebsite.urlList?.join("\n") || "");
    setSchedule(editingWebsite.schedule);

    // Load alert settings
    setAlertSeverityThreshold(
      editingWebsite.alertSeverityThreshold ?? "Medium"
    );

    // Load quiet hours settings
    setQuietHoursEnabled(editingWebsite.quietHoursEnabled ?? false);
    setQuietHoursStart(editingWebsite.quietHoursStart ?? "22:00");
    setQuietHoursEnd(editingWebsite.quietHoursEnd ?? "08:00");

    // Load crawling settings
    setMaxPagesPerScan(editingWebsite.maxPagesPerScan ?? 50);
  } else {
    setDomain("");
    setUrls("");
    setSchedule("Daily");

    // Reset alert settings
    setAlertSeverityThreshold("Medium");

    // Reset quiet hours settings
    setQuietHoursEnabled(false);
    setQuietHoursStart("22:00");
    setQuietHoursEnd("08:00");

    // Reset crawling settings
    setMaxPagesPerScan(50);
  }

  setShowAdvancedSettings(false);
}, [editingWebsite, isOpen]);

  if (!isOpen) return null;
//form submit
  const handleSubmit = () => {
  // Clear previous errors
  setDomainError("");
  setUrlsError("");
  setPagesError("");
setQuietHoursError("");

  // Normalize domain
  const cleanDomain = domain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");

  // 1. Domain validation
  if (!cleanDomain) {
    setDomainError("Website domain is required.");
    return;
  }

  const domainPattern =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

  if (!domainPattern.test(cleanDomain)) {
    setDomainError("Please enter a valid domain (e.g. example.com).");
    return;
  }
  // 2. Duplicate domain validation
const isDuplicateDomain = existingWatchlists.some((website) => {
  const existingDomain = website.domain
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/+$/, "");

  return (
    existingDomain === cleanDomain &&
    website.id !== editingWebsite?.id
  );
});

if (isDuplicateDomain) {
  setDomainError("This website is already in your watchlist.");
  return;
}

  // Split URLs into individual lines
  const urlArray = urls
    .split("\n")
    .map((url) => url.trim())
    .filter(Boolean);

  // 2. URL required validation
  if (urlArray.length === 0) {
    setUrlsError("Please enter at least one URL.");
    return;
  }

  const parsedUrls: URL[] = [];

  // 3. URL format and domain validation
  for (const url of urlArray) {
    try {
      if (!/^https?:\/\//i.test(url)) {
        setUrlsError(
          `Invalid URL: ${url}. URLs must start with http:// or https://.`
        );
        return;
      }

      const parsedUrl = new URL(url);

      if (
        parsedUrl.protocol !== "http:" &&
        parsedUrl.protocol !== "https:"
      ) {
        setUrlsError(`Invalid URL protocol: ${url}`);
        return;
      }

      const hostname = parsedUrl.hostname
        .toLowerCase()
        .replace(/^www\./, "");

      if (
        hostname !== cleanDomain &&
        !hostname.endsWith(`.${cleanDomain}`)
      ) {
        setUrlsError(
          `The URL ${url} does not belong to ${cleanDomain}.`
        );
        return;
      }

      parsedUrls.push(parsedUrl);
    } catch {
      setUrlsError(`Please enter a valid URL: ${url}`);
      return;
    }
  }

  // 4. Duplicate URL validation
  const uniqueUrls = new Set(
    parsedUrls.map((url) => url.href)
  );

  if (uniqueUrls.size !== parsedUrls.length) {
    setUrlsError("Duplicate URLs are not allowed.");
    return;
  }
  // 5. Maximum pages per scan validation
if (
  !Number.isInteger(maxPagesPerScan) ||
  maxPagesPerScan < 1 ||
  maxPagesPerScan > 500
) {
  setShowAdvancedSettings(true);
  setPagesError("Enter a whole number between 1 and 500.");
  return;
}

// 6. Quiet hours validation
if (quietHoursEnabled) {
  if (!quietHoursStart || !quietHoursEnd) {
    setShowAdvancedSettings(true);
    setQuietHoursError("Please select both start and end times.");
    return;
  }

  if (quietHoursStart === quietHoursEnd) {
    setShowAdvancedSettings(true);
    setQuietHoursError("Start and end times cannot be the same.");
    return;
  }
}
 // All validations passed
if (editingWebsite) {
  const updatedWebsite: Watchlist = {
    ...editingWebsite,
    domain: cleanDomain,
    urls: urlArray.length,
    urlList: urlArray,
    schedule,

    // Alert settings
    alertSeverityThreshold,

    // Quiet hours settings
    quietHoursEnabled,
    quietHoursStart,
    quietHoursEnd,

    // Crawling settings
    maxPagesPerScan,
  };

  onUpdateWebsite(updatedWebsite);
} else {
  onAddWebsite({
    domain: cleanDomain,
    urls: urlArray,
    schedule,
    alertSeverityThreshold,
    quietHoursEnabled,
    quietHoursStart,
    quietHoursEnd,
    maxPagesPerScan,
  });
}

onClose();
};

 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-xl rounded-2xl border border-emerald-500/20 bg-[#05170d] shadow-2xl">

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-emerald-500/10 p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-500/10 p-3">
              <Globe size={20} className="text-emerald-400" />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white">
                {editingWebsite ? "Edit Website" : "Add Website"}
              </h2>

              <p className="text-sm text-slate-400">
                {editingWebsite
                  ? "Update your website monitoring configuration."
                  : "Configure a new website to monitor."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="space-y-5 p-5">

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Website Domain
            </label>

            <input
              type="text"
              value={domain}
              onChange={(e) => 
                {setDomain(e.target.value);
                    setDomainError("");
                }}
              placeholder="example.com"
              className={`w-full rounded-xl border ${
  domainError
    ? "border-red-500"
    : "border-emerald-500/20"
} bg-[#020603] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500`}/>
{domainError && (
  <p className="mt-2 text-xs text-red-400">
    {domainError}
  </p>
)}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Public URLs
            </label>

            <textarea
              rows={4}
              value={urls}
              onChange={(e) =>
                 {setUrls(e.target.value);
                  setUrlsError("");
                 }}
              placeholder={"https://example.com/\nhttps://example.com/pricing"}
              className={`w-full resize-none rounded-xl border ${
  urlsError
    ? "border-red-500"
    : "border-emerald-500/20"
} bg-[#020603] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-emerald-500`}/>
{urlsError && (
  <p className="mt-2 text-xs text-red-400">
    {urlsError}
  </p>
)}

            <p className="mt-2 text-xs text-slate-500">
              Enter one public URL per line.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Monitoring Schedule
            </label>

            <select
              value={schedule}
              onChange={(e) =>
                setSchedule(e.target.value as "Daily" | "Weekly")
              }
              className="w-full rounded-xl border border-emerald-500/20 bg-[#020603] px-4 py-3 text-sm text-white outline-none focus:border-emerald-500"
            >
              <option value="Daily">Daily</option>
              <option value="Weekly">Weekly</option>
            </select>
          </div>
        </div>
              {/* Advanced Monitoring Settings */}
<div className="border-t border-emerald-500/20 pt-4 mt-4">
  <button
    type="button"
    onClick={() => setShowAdvancedSettings((prev) => !prev)}
    className="w-full flex items-center justify-between text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition"
  >
    <span className="flex items-center gap-2 px-4 py-2">
      <Settings2 size={16} />
      Advanced Monitoring Settings
    </span>

    {showAdvancedSettings ? (
      <div className="p-3">
      <ChevronUp size={18}  /></div>
    ) : (
      <div className="p-3">
      <ChevronDown size={18} /></div>
    )}
  </button>

  {showAdvancedSettings && (
    <div className="mt-5 space-y-5 p-8">

      {/* Alert Severity Threshold */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Alert Severity Threshold
        </label>

        <select
          value={alertSeverityThreshold}
          onChange={(e) =>
            setAlertSeverityThreshold(
              e.target.value as "High" | "Medium" | "Low"
            )
          }
          className="w-full rounded-lg border border-emerald-500/20 bg-[#05170d] px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
        >
          <option value="Low">Low — All alerts</option>
          <option value="Medium">Medium — Medium and High</option>
          <option value="High">High — High only</option>
        </select>

        <p className="mt-1 text-xs text-slate-500">
          Choose the minimum severity level for notifications.
        </p>
      </div>

      {/* Quiet Hours */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 text-sm font-medium text-slate-300">
          <input
            type="checkbox"
            checked={quietHoursEnabled}
            onChange={(e) => setQuietHoursEnabled(e.target.checked)}
            className="h-4 w-4 accent-emerald-500"
          />
          Enable Quiet Hours
        </label>

        {quietHoursEnabled && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-2">
                Start Time
              </label>
              <input
                type="time"
                value={quietHoursStart}
                onChange={(e) => setQuietHoursStart(e.target.value)}
                className="w-full rounded-lg border border-emerald-500/20 bg-[#05170d] px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-2">
                End Time
              </label>
              <input
                type="time"
                value={quietHoursEnd}
                onChange={(e) => setQuietHoursEnd(e.target.value)}
                className="w-full rounded-lg border border-emerald-500/20 bg-[#05170d] px-3 py-2 text-sm text-white outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        )}
        {quietHoursError && (
  <p className="text-xs text-red-400">{quietHoursError}</p>
)}
        <p className="text-xs text-slate-500">
          Notifications will be suppressed during quiet hours. Monitoring scans will continue.
        </p>
      </div>

      {/* Maximum Pages Per Scan */}
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Maximum Pages Per Scan
        </label>

        <input
          type="number"
          min={1}
          max={500}
          value={maxPagesPerScan}
          onChange={(e) =>
            setMaxPagesPerScan(Number(e.target.value))
          }
          className="w-full rounded-lg border border-emerald-500/20 bg-[#05170d] px-3 py-2.5 text-sm text-white outline-none focus:border-emerald-500"
        />
        {pagesError && (
  <p className="mt-1 text-xs text-red-400">{pagesError}</p>
)}
        <p className="mt-1 text-xs text-slate-500">
          Maximum number of pages to check during each monitoring scan (1–500).
        </p>

      </div>

    </div>
  )}
</div>
        {/* Modal Footer */}
        <div className="flex justify-end gap-3 border-t border-emerald-500/10 p-5">

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-emerald-500/20 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-[#020603] transition hover:bg-emerald-400"
          >
            {editingWebsite ? "Save Changes" : "Add to Watchlist"}
          </button>

        </div>
      </div>
    </div>
  );
}
