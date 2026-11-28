export function levelTone(nav: string) {
  if (nav === "A1" || nav === "A2" || nav === "B1") return "bg-terra text-on-terra";
  return "bg-terra-soft text-terra";
}
