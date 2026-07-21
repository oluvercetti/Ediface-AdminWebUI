export function formatWholeNumberInput(value: unknown): string {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function parseWholeNumberInput(value: string): number | undefined {
  const digits = value.replace(/\D/g, "");
  return digits === "" ? undefined : Number(digits);
}
