// Excel "=", "+", "-", "@" se shuru hone wale text ko formula samajhta hai, isliye aage ' lagate hain.
export function toCsv(rows: string[][]) {
  const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;
  return "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
}
