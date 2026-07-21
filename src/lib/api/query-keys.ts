export const investorKeys = {
  all: ["investors"] as const,
  list: (q?: string) => ["investors", "list", q ?? ""] as const,
  detail: (id: string) => ["investors", "detail", id] as const,
};
