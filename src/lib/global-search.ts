import type { AdminRole } from "@/stores/admin-store";

export type SearchKind = "investor" | "transaction" | "project";

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  occurredAt?: string;
}

export interface GlobalSearchResponse {
  investors: SearchResult[];
  transactions: SearchResult[];
  projects: SearchResult[];
}

export interface SearchGroup {
  kind: SearchKind;
  label: string;
  results: SearchResult[];
}

const GROUPS: Array<{
  kind: SearchKind;
  label: string;
  key: keyof GlobalSearchResponse;
  roles: AdminRole[];
}> = [
  { kind: "investor", label: "Investors", key: "investors", roles: ["SUPER", "OPS", "AUDITOR"] },
  { kind: "transaction", label: "Transactions", key: "transactions", roles: ["SUPER", "FINANCE", "AUDITOR"] },
  { kind: "project", label: "Projects", key: "projects", roles: ["SUPER", "CATALOGUE"] },
];

export function visibleSearchGroups(
  response: GlobalSearchResponse,
  role: AdminRole,
): SearchGroup[] {
  return GROUPS.filter((group) => group.roles.includes(role) && response[group.key].length > 0).map(
    (group) => ({ kind: group.kind, label: group.label, results: response[group.key] }),
  );
}

export function resultHref(kind: SearchKind, id: string): string {
  const encoded = encodeURIComponent(id);
  if (kind === "investor") return `/investors?investor=${encoded}`;
  if (kind === "transaction") return `/monitoring?q=${encoded}`;
  return `/catalogue/${encoded}`;
}
