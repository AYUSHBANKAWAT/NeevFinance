export function formatINR(value: number): string {
  const abs = Math.abs(value);
  if (abs >= 1e7) {
    return `INR ${(value / 1e7).toFixed(2)} Cr`;
  }
  if (abs >= 1e5) {
    return `INR ${(value / 1e5).toFixed(2)} L`;
  }
  return `INR ${Math.round(value).toLocaleString('en-IN')}`;
}
