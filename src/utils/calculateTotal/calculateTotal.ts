export function calculateTotal(input: string): number {
  if (!input) return 0;

  const parts = input
    .split(/[\n,]+/)          // split on newlines and/or commas
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

    let total = 0
    for (const part of parts) {
      const n = Number(part);
      if (!Number.isFinite(n)) return 0;
total += n;
    }
    return total;
  }