/**
 * Approximate pronunciation of Castilian Spanish written in Arabic letters.
 * Spanish spelling is regular enough that the rules below cover every word in
 * the notebook. It is an aid, not IPA: e and i are both written ي, b and v and
 * p are written ب, and stress is not marked (see the pronunciation guide).
 */
const VOWEL = /[aeiouáéíóúü]/;

function plain(ch: string) {
  return ch.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function vowel(ch: string, initial: boolean) {
  const v = plain(ch);
  if (initial) {
    if (v === "a") return "أ";
    if (v === "e" || v === "i") return "إي";
    return "أو";
  }
  if (v === "a") return "ا";
  if (v === "e" || v === "i") return "ي";
  return "و";
}

function word(w: string): string {
  const s = w.toLowerCase();
  let out = "";
  let i: number;
  // Treat a leading silent h as absent so the vowel after it carries the hamza.
  const start = s.startsWith("h") && !s.startsWith("ch") ? 1 : 0;
  if (s === "y") return "إي";
  i = start;
  while (i < s.length) {
    const c = s[i];
    const n = s[i + 1] ?? "";
    const n2 = s[i + 2] ?? "";
    const initial = out.length === 0;
    if (VOWEL.test(c)) {
      out += vowel(c, initial);
      i += 1;
      continue;
    }
    if (c === "c" && n === "h") {
      out += "تش";
      i += 2;
      continue;
    }
    if (c === "l" && n === "l") {
      out += "ي";
      i += 2;
      continue;
    }
    if (c === "r" && n === "r") {
      out += "رّ";
      i += 2;
      continue;
    }
    if (c === "q" && n === "u") {
      out += "ك";
      i += 2;
      continue;
    }
    if (c === "g" && n === "u" && /[eéií]/.test(n2)) {
      out += "غ";
      i += 2;
      continue;
    }
    if (c === "c") {
      out += /[eéií]/.test(n) ? "ث" : "ك";
      i += 1;
      continue;
    }
    if (c === "g") {
      out += /[eéií]/.test(n) ? "خ" : "غ";
      i += 1;
      continue;
    }
    if (c === "y") {
      // Final y (hoy, muy) is a vowel sound; otherwise a consonant.
      out += i === s.length - 1 || !VOWEL.test(n) ? (initial ? "إي" : "ي") : "ي";
      i += 1;
      continue;
    }
    if (c === "r") {
      const prev = s[i - 1] ?? "";
      out += i === start || /[nls]/.test(prev) ? "رّ" : "ر";
      i += 1;
      continue;
    }
    const map: Record<string, string> = {
      b: "ب",
      v: "ب",
      p: "ب",
      d: "د",
      t: "ت",
      f: "ف",
      j: "خ",
      k: "ك",
      l: "ل",
      m: "م",
      n: "ن",
      ñ: "ني",
      s: "س",
      z: "ث",
      x: "كس",
      w: "و",
      h: "",
    };
    out += map[c] ?? c;
    i += 1;
  }
  return out;
}

export function arabicPron(es: string): string {
  return es
    .replace(/\([^)]*\)/g, " ")
    .replace(/[¿?¡!.,;:…"«»()]/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) =>
      /[a-záéíóúüñ]/i.test(w)
        ? w
            .split(/([-/])/)
            .map((part) => (part === "-" || part === "/" ? part : word(part)))
            .join("")
        : w,
    )
    .join(" ");
}
