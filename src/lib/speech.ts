import type { Lang } from "@/lib/curriculum/types";

/** BCP-47 tags used for Web Speech and Android TTS. */
export const SPEECH_LANG: Record<Lang, string> = {
  es: "es-ES",
  de: "de-DE",
  fr: "fr-FR",
};

export function speechBcp47(lang: Lang): string {
  return SPEECH_LANG[lang];
}

export type VoiceLike = { lang: string; name?: string; localService?: boolean };

function norm(tag: string): string {
  return tag.trim().toLowerCase().replace(/_/g, "-");
}

/**
 * Pick a voice for the lesson language. Prefers the regional tag (es-ES, de-DE,
 * fr-FR), then any other voice in the same language (e.g. es-MX).
 */
export function pickVoice<T extends VoiceLike>(voices: readonly T[], lang: Lang): T | undefined {
  const wanted = norm(SPEECH_LANG[lang]);
  const prefix = `${lang}-`;
  const exact: T[] = [];
  const sameLang: T[] = [];
  for (const v of voices) {
    const tag = norm(v.lang ?? "");
    if (tag === wanted) exact.push(v);
    else if (tag === lang || tag.startsWith(prefix)) sameLang.push(v);
  }
  const pool = exact.length ? exact : sameLang;
  if (!pool.length) return undefined;
  return pool.find((v) => v.localService) ?? pool[0];
}

export function hasSpeechSynthesis(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance === "function"
  );
}

export function listVoices(): SpeechSynthesisVoice[] {
  if (!hasSpeechSynthesis()) return [];
  return window.speechSynthesis.getVoices();
}

export function canSpeakWithVoices(voices: readonly VoiceLike[], lang: Lang): boolean {
  return pickVoice(voices, lang) !== undefined;
}

/** Speak `text` with a matching voice. No-op if none is available. */
export function speakWithWebSpeech(
  text: string,
  lang: Lang,
  voice?: VoiceLike,
  onEnd?: () => void,
): boolean {
  const trimmed = text.trim();
  if (!trimmed || !hasSpeechSynthesis()) return false;
  const chosen = (voice as SpeechSynthesisVoice | undefined) ?? pickVoice(listVoices(), lang);
  if (!chosen) return false;
  const u = new SpeechSynthesisUtterance(trimmed);
  u.lang = speechBcp47(lang);
  u.voice = chosen;
  u.rate = 0.95;
  if (onEnd) {
    u.onend = onEnd;
    u.onerror = onEnd;
  }
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  return true;
}

export function stopWebSpeech(): void {
  if (hasSpeechSynthesis()) window.speechSynthesis.cancel();
}
