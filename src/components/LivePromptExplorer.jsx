"use client";

import { useState, useMemo } from "react";
import { Search, X, ExternalLink, RotateCcw } from "lucide-react";

function renderStatusPill(status) {
  if (status === "mentioned") {
    return (
      <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-950/90 text-[#3eeba3] border border-emerald-700/60">
        Mentioned
      </span>
    );
  }
  if (status === "citation_only") {
    return (
      <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-amber-950/70 text-amber-300 border border-amber-700/60">
        Cited Only
      </span>
    );
  }
  return (
    <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-neutral-900 text-neutral-500 border border-neutral-800">
      Absent
    </span>
  );
}

/**
 * Interactive 30-prompt Google Grounded Search explorer with live keyword search,
 * status filter, batch filter, expandable cited URLs, and empty-state reset.
 */
export default function LivePromptExplorer({ prompts, summary }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [batchFilter, setBatchFilter] = useState("all");
  const [expandedUrlIds, setExpandedUrlIds] = useState({});

  const queryTokens = useMemo(
    () => searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [searchQuery]
  );

  const filteredPrompts = useMemo(() => {
    return prompts.filter((item) => {
      if (batchFilter !== "all" && String(item.batch) !== batchFilter) {
        return false;
      }
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (queryTokens.length > 0) {
        const sourcesText = (item.sources || [])
          .map((src) => `${src.label || ""} ${src.url || ""}`)
          .join(" ");
        const haystack = [
          `p${item.id}`,
          item.prompt,
          item.tools,
          item.note,
          item.origin,
          sourcesText,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!queryTokens.every((token) => haystack.includes(token))) {
          return false;
        }
      }
      return true;
    });
  }, [prompts, batchFilter, statusFilter, queryTokens]);

  const hasActiveFilters =
    searchQuery.trim() !== "" || statusFilter !== "all" || batchFilter !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setBatchFilter("all");
  };

  const togglePromptUrls = (id) => {
    setExpandedUrlIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-4">
      {/* Live Keyword Search + Status & Batch Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search
            className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search prompts, winning tools, cited domains/URLs, notes, or origin (e.g. Jules, Northflank, github.com)..."
            aria-label="Search 30 live Google prompts"
            className="w-full bg-[#0d0d0d] border border-neutral-800 rounded-md pl-9 pr-9 py-2 text-xs font-mono text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#3eeba3] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white p-0.5 rounded cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all", label: `All (${prompts.length})` },
              { key: "mentioned", label: `Mentioned (${summary.mentionedCount})` },
              { key: "citation_only", label: `Cited Only (${summary.citationOnlyCount})` },
              { key: "absent", label: `Absent (${summary.absentCount})` },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                  statusFilter === tab.key
                    ? "bg-[#3eeba3] text-black font-bold"
                    : "bg-neutral-900 text-neutral-300 border border-neutral-800 hover:bg-neutral-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { key: "all", label: "P1-P30" },
              { key: "1", label: "Batch 1 (P1-15)" },
              { key: "2", label: "Batch 2 (P16-30)" },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setBatchFilter(tab.key)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono cursor-pointer transition-colors ${
                  batchFilter === tab.key
                    ? "bg-white text-black font-bold"
                    : "bg-neutral-900 text-neutral-400 border border-neutral-800 hover:bg-neutral-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-neutral-500">
          <span>
            Showing <strong className="text-neutral-200">{filteredPrompts.length}</strong> of{" "}
            {prompts.length} prompts
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[#3eeba3] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Results List or Empty State */}
      {filteredPrompts.length === 0 ? (
        <div className="border border-neutral-800 rounded-lg bg-[#0d0d0d] px-5 py-10 text-center space-y-3">
          <div className="w-9 h-9 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center mx-auto">
            <Search className="w-4 h-4 text-neutral-500" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-semibold text-white">No matching prompts</div>
            <p className="text-xs text-neutral-400 m-0 max-w-md mx-auto">
              {searchQuery.trim()
                ? `No prompts matched "${searchQuery.trim()}" under the active status and batch filters.`
                : "No prompts match the selected status and batch filters."}
            </p>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-[#3eeba3] text-black font-mono font-bold text-xs hover:bg-[#34d399] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset filters</span>
          </button>
        </div>
      ) : (
        <div className="divide-y divide-neutral-800 border border-neutral-800 rounded-lg bg-[#0d0d0d]">
          {filteredPrompts.map((row) => {
            const urlsOpen = Boolean(expandedUrlIds[row.id]);
            const matchingUrlCount =
              queryTokens.length > 0
                ? row.sources.filter((src) => {
                    const text = `${src.label || ""} ${src.url || ""}`.toLowerCase();
                    return queryTokens.every((token) => text.includes(token));
                  }).length
                : 0;

            return (
              <div key={row.id} className="p-3.5 text-xs space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 min-w-0">
                    <span className="font-mono text-neutral-500 font-bold">P{row.id}</span>
                    {renderStatusPill(row.status)}
                    <span className="font-mono text-[10px] text-neutral-500">{row.origin}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => togglePromptUrls(row.id)}
                    className="self-start sm:self-auto font-mono text-[11px] text-[#3eeba3] hover:underline cursor-pointer shrink-0"
                  >
                    {urlsOpen
                      ? `Hide ${row.sources.length} URLs`
                      : matchingUrlCount > 0
                      ? `+ ${row.sources.length} cited URLs (${matchingUrlCount} match)`
                      : `+ ${row.sources.length} cited URLs`}
                  </button>
                </div>

                <div className="text-white font-medium">&ldquo;{row.prompt}&rdquo;</div>

                <div className="text-neutral-400 text-[11px] leading-relaxed">
                  <span className="text-neutral-500 font-mono">Winners:</span> {row.tools}
                </div>

                {row.note && (
                  <div className="text-amber-300/90 text-[11px] font-mono bg-amber-950/30 border border-amber-800/40 rounded px-2.5 py-1">
                    {row.note}
                  </div>
                )}

                {urlsOpen && (
                  <div className="pt-2 pl-3 border-l border-neutral-800 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {row.sources.map((src) => {
                      const srcMatches =
                        queryTokens.length > 0 &&
                        queryTokens.every((token) =>
                          `${src.label || ""} ${src.url || ""}`.toLowerCase().includes(token)
                        );

                      return (
                        <a
                          key={src.url}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-[11px] font-mono truncate no-underline ${
                            srcMatches
                              ? "text-[#3eeba3] font-semibold"
                              : "text-neutral-300 hover:text-[#3eeba3]"
                          }`}
                          title={src.url}
                        >
                          <ExternalLink
                            className={`w-3 h-3 shrink-0 ${
                              srcMatches ? "text-[#3eeba3]" : "text-neutral-500"
                            }`}
                          />
                          <span className="truncate">
                            {src.url.replace(/^https?:\/\/(www\.)?/, "")}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
