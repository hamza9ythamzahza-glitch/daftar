export function levelTone(nav: string) {
  if (["A1", "A2", "B1", "B2", "C1", "C2"].includes(nav)) return "bg-terra text-on-terra";
  return "bg-terra-soft text-terra";
}
