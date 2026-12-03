import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canSpeakWithVoices, pickVoice, speechBcp47, SPEECH_LANG } from "./speech.ts";

const voices = [
  { lang: "en-US", name: "English", localService: true },
  { lang: "es-MX", name: "Mexico", localService: true },
  { lang: "es-ES", name: "Spain", localService: false },
  { lang: "de_DE", name: "German underscore", localService: true },
  { lang: "fr-FR", name: "French", localService: true },
];

describe("speechBcp47", () => {
  it("maps the three lesson languages to Castilian, German and French tags", () => {
    assert.equal(speechBcp47("es"), "es-ES");
    assert.equal(speechBcp47("de"), "de-DE");
    assert.equal(speechBcp47("fr"), "fr-FR");
    assert.deepEqual(SPEECH_LANG, { es: "es-ES", de: "de-DE", fr: "fr-FR" });
  });
});

describe("pickVoice", () => {
  it("prefers the regional tag over another voice in the same language", () => {
    const v = pickVoice(voices, "es");
    assert.equal(v?.name, "Spain");
  });

  it("accepts an underscore locale and a same-language fallback", () => {
    assert.equal(pickVoice(voices, "de")?.name, "German underscore");
    assert.equal(
      pickVoice(
        voices.filter((v) => v.lang !== "es-ES"),
        "es",
      )?.name,
      "Mexico",
    );
  });

  it("returns undefined when no matching voice is installed", () => {
    assert.equal(pickVoice(voices, "de"), pickVoice(voices, "de")); // sanity
    assert.equal(pickVoice([{ lang: "en-US", name: "English" }], "fr"), undefined);
    assert.equal(canSpeakWithVoices(voices, "fr"), true);
    assert.equal(canSpeakWithVoices([{ lang: "en-GB" }], "es"), false);
  });
});
