"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AInput } from "@/components/admin/primitives";
import { Icon } from "@/components/icons";
import { useGlobalSearch } from "@/lib/api/queries";
import {
  resultHref,
  visibleSearchGroups,
  type GlobalSearchResponse,
  type SearchKind,
  type SearchResult,
} from "@/lib/global-search";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import type { AdminRole } from "@/stores/admin-store";

const EMPTY: GlobalSearchResponse = { investors: [], transactions: [], projects: [] };
const ICONS: Record<SearchKind, string> = {
  investor: "user",
  transaction: "pulse",
  project: "building",
};

export function GlobalSearch({ role }: { role: AdminRole }) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const debounced = useDebouncedValue(value.trim());
  const query = useGlobalSearch(debounced);
  const groups = useMemo(
    () => visibleSearchGroups(query.data ?? EMPTY, role),
    [query.data, role],
  );
  const flatResults = groups.flatMap((group) =>
    group.results.map((result) => ({ kind: group.kind, result })),
  );
  const shouldShow = open && value.trim().length > 0;

  const select = (kind: SearchKind, result: SearchResult) => {
    setOpen(false);
    setValue("");
    setActiveIndex(-1);
    router.push(resultHref(kind, result.id));
  };

  return (
    <div
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <AInput
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          setOpen(true);
          setActiveIndex(-1);
        }}
        onFocus={() => {
          if (value.trim()) setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setOpen(false);
            return;
          }
          if (!flatResults.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex((index) => (index + 1) % flatResults.length);
          } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex((index) => (index <= 0 ? flatResults.length - 1 : index - 1));
          } else if (event.key === "Enter" && activeIndex >= 0) {
            event.preventDefault();
            const selected = flatResults[activeIndex];
            if (selected) select(selected.kind, selected.result);
          }
        }}
        placeholder="Search investors, transactions, projects…"
        ariaLabel="Search investors, transactions and projects"
        leftIcon={<Icon.search size={16} />}
        width={340}
      />

      {shouldShow && (
        <div className="absolute top-11 left-0 z-[60] max-h-[min(480px,70vh)] w-105 overflow-y-auto rounded-xl border border-line bg-surface p-2 shadow-pop">
          {value.trim().length < 2 && (
            <div className="px-3 py-4 text-sm text-muted">Type at least 2 characters to search.</div>
          )}
          {value.trim().length >= 2 && query.isLoading && (
            <div className="px-3 py-4 text-sm text-muted">Searching…</div>
          )}
          {value.trim().length >= 2 && query.isError && (
            <div className="px-3 py-4 text-sm text-danger">Search failed. Please try again.</div>
          )}
          {value.trim().length >= 2 && !query.isLoading && !query.isError && groups.length === 0 && (
            <div className="px-3 py-4 text-sm text-muted">No results found.</div>
          )}
          {groups.map((group) => (
            <section key={group.kind} className="mb-1 last:mb-0">
              <div className="px-2.5 pt-2 pb-1 text-[11px] font-bold tracking-[.06em] text-muted uppercase">
                {group.label}
              </div>
              {group.results.map((result) => {
                const resultIndex = flatResults.findIndex(
                  (item) => item.kind === group.kind && item.result.id === result.id,
                );
                const Glyph = Icon[ICONS[group.kind]];
                return (
                  <button
                    key={`${group.kind}-${result.id}`}
                    type="button"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => select(group.kind, result)}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left ${
                      activeIndex === resultIndex ? "bg-primary-tint" : "hover:bg-canvas"
                    }`}
                  >
                    <span className="grid h-8 w-8 flex-none place-items-center rounded-md bg-primary-tint text-brand">
                      <Glyph size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-ink">{result.title}</span>
                      <span className="block truncate text-xs text-muted">{result.subtitle}</span>
                    </span>
                    <Icon.chevR size={14} className="text-muted" />
                  </button>
                );
              })}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
