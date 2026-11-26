"use client";

import { useState, useMemo } from "react";

/**
 * Shared responsive horizontal bar row renderer for dark audit panels.
 * Keeps Replicas visually anchored in #3eeba3 while peers render in neutral slate.
 */
function HorizontalBarList({ items, ariaLabel }) {
  return (
    <ul className="space-y-2 m-0 p-0 list-none" aria-label={ariaLabel}>
      {items.map((item) => {
        const pct = item.maxValue > 0 ? Math.min(100, Math.max(0, (item.value / item.maxValue) * 100)) : 0;
        const barWidth = item.value > 0 ? Math.max(pct, 3) : 0;

        return (
          <li
            key={item.key}
            className={`group rounded-md border px-3 py-2 transition-colors ${
              item.isHighlight
                ? "bg-[#3eeba3]/[0.08] border-[#3eeba3]/55 shadow-[0_0_16px_rgba(62,235,163,0.08)]"
                : "bg-[#0d0d0d]/85 border-neutral-800/85 hover:border-neutral-700 hover:bg-neutral-900/60"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-1.5">
              <div className="flex items-center gap-2 min-w-0">
                {item.rank !== undefined && (
                  <span
                    className={`font-mono text-[10px] w-5 shrink-0 tabular-nums ${
                      item.isHighlight ? "text-[#3eeba3] font-bold" : "text-neutral-500"
                    }`}
                  >
                    #{item.rank}
                  </span>
                )}
                <span
                  className={`font-mono text-xs font-semibold truncate ${
                    item.isHighlight ? "text-[#3eeba3]" : "text-neutral-100"
                  }`}
                >
                  {item.label}
                </span>
                {item.badge && (
                  <span className="font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-[#3eeba3]/20 text-[#3eeba3] border border-[#3eeba3]/45 shrink-0">
                    {item.badge}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums shrink-0 ml-auto">
                {item.secondaryMetric && (
                  <span className="text-neutral-500 hidden sm:inline">{item.secondaryMetric}</span>
                )}
                <span
                  className={`font-bold ${
                    item.isHighlight ? "text-[#3eeba3]" : "text-neutral-200"
                  }`}
                >
                  {item.primaryMetric}
                </span>
              </div>
            </div>

            <div
              className="w-full h-2 rounded-full bg-neutral-900 border border-neutral-800/90 overflow-hidden"
              role="progressbar"
              aria-valuenow={item.value}
              aria-valuemin={0}
              aria-valuemax={item.maxValue}
              aria-label={`${item.label}: ${item.primaryMetric}`}
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  item.isHighlight
                    ? "bg-gradient-to-r from-[#3eeba3]/80 to-[#3eeba3] shadow-[0_0_10px_rgba(62,235,163,0.45)]"
                    : "bg-neutral-500/75 group-hover:bg-neutral-400/85"
                }`}
                style={{ width: `${barWidth}%` }}
              />
            </div>

            {(item.sublabel || item.secondaryMetric) && (
              <div className="mt-1.5 flex items-center justify-between gap-2">
                {item.sublabel ? (
                  <p
                    className="text-[11px] text-neutral-500 truncate m-0"
                    title={item.sublabel}
                  >
                    {item.sublabel}
                  </p>
                ) : (
                  <span />
                )}
                {item.secondaryMetric && (
                  <span className="font-mono text-[10px] text-neutral-500 sm:hidden shrink-0">
                    {item.secondaryMetric}
                  </span>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Interactive horizontal bar chart for COMPETITOR_FREQUENCY (45 commercial slots across 5 engines).
 */
export function CompetitorFrequencyChart({ data, totalSlots = 45, totalPrompts = 9 }) {
  const [metric, setMetric] = useState("slots");

  const items = useMemo(() => {
    const sorted = [...data].sort((a, b) => {
      if (metric === "prompts") {
        return b.prompts - a.prompts || b.slots - a.slots;
      }
      return b.slots - a.slots || b.prompts - a.prompts;
    });

    return sorted.map((c, idx) => {
      const value = metric === "prompts" ? c.prompts : c.slots;
      const maxValue = metric === "prompts" ? totalPrompts : totalSlots;
      const pct = maxValue > 0 ? Math.round((value / maxValue) * 100) : 0;

      return {
        key: c.name,
        rank: idx + 1,
        label: c.name,
        badge: c.isReplicas ? "YOU" : undefined,
        value,
        maxValue,
        primaryMetric: `${value}/${maxValue} (${pct}%)`,
        secondaryMetric:
          metric === "prompts" ? `${c.slots}/${totalSlots} slots` : `${c.prompts}/${totalPrompts} prompts`,
        isHighlight: Boolean(c.isReplicas),
      };
    });
  }, [data, metric, totalSlots, totalPrompts]);

  const replicasRow = useMemo(() => data.find((d) => d.isReplicas), [data]);
  const leaderRow = useMemo(
    () => [...data].sort((a, b) => b.slots - a.slots)[0],
    [data]
  );

  return (
    <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="font-mono text-[11px] text-[#3eeba3] uppercase font-bold tracking-wider">
            5-Engine Peer Share (P01–P09)
          </div>
          <h3 className="text-base font-bold text-white tracking-tight m-0">
            {totalSlots} Commercial Slots
          </h3>
          <p className="text-xs text-neutral-400 m-0">
            Manual audit across Claude, ChatGPT, Grok, Perplexity &amp; Google.
          </p>
        </div>

        <div
          className="inline-flex items-center rounded-md bg-[#0d0d0d] border border-neutral-800 p-0.5 shrink-0 self-start"
          role="group"
          aria-label="Competitor chart metric"
        >
          {[
            { key: "slots", label: `Slots /${totalSlots}` },
            { key: "prompts", label: `Prompts /${totalPrompts}` },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setMetric(opt.key)}
              aria-pressed={metric === opt.key}
              className={`px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                metric === opt.key
                  ? "bg-[#3eeba3] text-black font-bold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <HorizontalBarList
        items={items}
        ariaLabel="Competitor appearances across 45 commercial slots"
      />

      {replicasRow && leaderRow && (
        <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-400">
          <span>
            Replicas:{" "}
            <strong className="text-[#3eeba3]">
              {replicasRow.slots}/{totalSlots} ({Math.round((replicasRow.slots / totalSlots) * 100)}%)
            </strong>{" "}
            across {replicasRow.prompts}/{totalPrompts} prompts
          </span>
          <span>
            Leader: <strong className="text-neutral-200">{leaderRow.name}</strong> ({leaderRow.slots}/{totalSlots})
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Interactive horizontal bar chart for TOP_CITED_DOMAINS_30 (30-prompt Google Grounded Search citations).
 */
export function TopCitedDomainsChart({
  data,
  totalPrompts = 30,
  uniqueUrls = 240,
  perPromptUrls = 253,
}) {
  const [metric, setMetric] = useState("prompts");

  const maxUrls = useMemo(
    () => Math.max(...data.map((d) => d.urls), 1),
    [data]
  );

  const items = useMemo(() => {
    const sorted = [...data].sort((a, b) => {
      if (metric === "urls") {
        return b.urls - a.urls || b.prompts - a.prompts;
      }
      return b.prompts - a.prompts || b.urls - a.urls;
    });

    return sorted.map((d, idx) => {
      const isReplicas = d.domain === "replicas.dev";
      const value = metric === "urls" ? d.urls : d.prompts;
      const maxValue = metric === "urls" ? maxUrls : totalPrompts;
      const promptPct = totalPrompts > 0 ? Math.round((d.prompts / totalPrompts) * 100) : 0;

      return {
        key: d.domain,
        rank: idx + 1,
        label: d.domain,
        badge: isReplicas ? "YOUR DOMAIN" : undefined,
        value,
        maxValue,
        primaryMetric:
          metric === "urls"
            ? `${d.urls} URLs`
            : `${d.prompts}/${totalPrompts} (${promptPct}%)`,
        secondaryMetric:
          metric === "urls"
            ? `${d.prompts}/${totalPrompts} (${promptPct}%)`
            : `${d.urls} URLs`,
        sublabel: d.note,
        isHighlight: isReplicas,
      };
    });
  }, [data, metric, maxUrls, totalPrompts]);

  const replicasDomainIndex = useMemo(
    () => data.findIndex((d) => d.domain === "replicas.dev"),
    [data]
  );
  const replicasDomain = replicasDomainIndex >= 0 ? data[replicasDomainIndex] : null;

  return (
    <div className="bg-[#141414] border border-neutral-800 rounded-lg p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="font-mono text-[11px] text-[#3eeba3] uppercase font-bold tracking-wider">
            Live Google Citations ({totalPrompts} Prompts)
          </div>
          <h3 className="text-base font-bold text-white tracking-tight m-0">
            Top Cited Root Domains
          </h3>
          <p className="text-xs text-neutral-400 m-0">
            Sources Google Grounded Search pulls from ({uniqueUrls} unique / {perPromptUrls} total URLs).
          </p>
        </div>

        <div
          className="inline-flex items-center rounded-md bg-[#0d0d0d] border border-neutral-800 p-0.5 shrink-0 self-start"
          role="group"
          aria-label="Cited domains chart metric"
        >
          {[
            { key: "prompts", label: `Prompts /${totalPrompts}` },
            { key: "urls", label: "Cited URLs" },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setMetric(opt.key)}
              aria-pressed={metric === opt.key}
              className={`px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                metric === opt.key
                  ? "bg-[#3eeba3] text-black font-bold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <HorizontalBarList
        items={items}
        ariaLabel="Most frequently cited root domains across 30 live Google prompts"
      />

      {replicasDomain && (
        <div className="pt-3 border-t border-neutral-800/80 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-400">
          <span>
            replicas.dev:{" "}
            <strong className="text-[#3eeba3]">
              #{replicasDomainIndex + 1} · {replicasDomain.prompts}/{totalPrompts} (
              {Math.round((replicasDomain.prompts / totalPrompts) * 100)}%)
            </strong>
          </span>
          <span>
            <strong className="text-neutral-200">{replicasDomain.urls}</strong> cited URLs
          </span>
        </div>
      )}
    </div>
  );
}
