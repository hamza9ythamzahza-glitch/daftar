import { test } from "node:test";
import assert from "node:assert/strict";
import { VERBS, regularForms, verbById } from "./conjugation.ts";
import { arabicPron } from "./pron.ts";

type Tense = keyof ReturnType<typeof regularForms>;
const form = (inf: string, tense: Tense, i: number) => verbById(inf)?.forms[tense][i];

test("every verb has six forms in every tense", () => {
  for (const v of VERBS) {
    for (const [tense, forms] of Object.entries(v.forms)) {
      assert.equal(forms.length, 6, `${v.inf} ${tense}`);
      for (const f of forms) assert.ok(f && f.trim(), `${v.inf} ${tense} empty`);
    }
    assert.equal(v.imperative.length, 5, v.inf);
  }
});

test("regular models conjugate correctly", () => {
  assert.deepEqual(verbById("hablar")?.forms.presente, [
    "hablo",
    "hablas",
    "habla",
    "hablamos",
    "habláis",
    "hablan",
  ]);
  assert.deepEqual(verbById("comer")?.forms.indefinido, [
    "comí",
    "comiste",
    "comió",
    "comimos",
    "comisteis",
    "comieron",
  ]);
  assert.deepEqual(verbById("vivir")?.forms.imperfecto, [
    "vivía",
    "vivías",
    "vivía",
    "vivíamos",
    "vivíais",
    "vivían",
  ]);
  assert.equal(form("vivir", "futuro", 3), "viviremos");
  assert.equal(form("hablar", "subjuntivo", 4), "habléis");
  assert.equal(form("comer", "perfecto", 0), "he comido");
});

test("key irregular forms", () => {
  assert.equal(form("tener", "futuro", 0), "tendré");
  assert.equal(form("hacer", "condicional", 2), "haría");
  assert.equal(form("decir", "indefinido", 5), "dijeron");
  assert.equal(form("dormir", "indefinido", 2), "durmió");
  assert.equal(form("ir", "imperfecto", 3), "íbamos");
  assert.equal(form("ser", "subjuntivo", 0), "sea");
  assert.equal(verbById("volver")?.participle, "vuelto");
  assert.equal(verbById("leer")?.gerund, "leyendo");
  assert.deepEqual(verbById("salir")?.imperative.slice(0, 2), ["sal", "salga"]);
  assert.equal(verbById("hablar")?.imperative[4], "no hables");
});

test("derived tenses: -ra subjunctive and compound forms", () => {
  assert.deepEqual(verbById("hablar")?.forms.subjImperfecto, [
    "hablara",
    "hablaras",
    "hablara",
    "habláramos",
    "hablarais",
    "hablaran",
  ]);
  assert.equal(form("tener", "subjImperfecto", 0), "tuviera");
  assert.equal(form("ser", "subjImperfecto", 3), "fuéramos");
  assert.equal(form("ir", "subjImperfecto", 3), "fuéramos");
  assert.equal(form("decir", "subjImperfecto", 5), "dijeran");
  assert.equal(form("dormir", "subjImperfecto", 0), "durmiera");
  assert.equal(form("leer", "subjImperfecto", 3), "leyéramos");
  assert.equal(form("comer", "pluscuamperfecto", 0), "había comido");
  assert.equal(form("hacer", "futuroPerfecto", 2), "habrá hecho");
  assert.equal(form("volver", "condicionalPerfecto", 0), "habría vuelto");
  assert.equal(form("ver", "subjPerfecto", 1), "hayas visto");
  assert.equal(form("escribir", "subjPluscuamperfecto", 3), "hubiéramos escrito");
});

test("arabic pronunciation follows Castilian spelling rules", () => {
  assert.equal(arabicPron("hola"), "أولا");
  assert.equal(arabicPron("gracias"), "غراثياس");
  assert.equal(arabicPron("guitarra"), "غيتارّا");
  assert.equal(arabicPron("jamón"), "خامون");
  assert.equal(arabicPron("llave"), "يابي");
  assert.equal(arabicPron("queso"), "كيسو");
  assert.equal(arabicPron("mañana"), "مانيانا");
  assert.equal(arabicPron("hoy"), "أوي");
  assert.equal(arabicPron("despertarse (e→ie)"), "ديسبيرتارسي");
});
