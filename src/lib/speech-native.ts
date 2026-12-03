import type { Lang } from "@/lib/curriculum/types";
import { speechBcp47 } from "./speech";

/**
 * On-device Android TTS via @capacitor-community/text-to-speech (MIT, no
 * extra permissions). Used only in the app build when Web Speech has no
 * matching voice — typical of the Capacitor WebView.
 */
export async function nativeLangSupported(lang: Lang): Promise<boolean> {
  try {
    const { TextToSpeech } = await import("@capacitor-community/text-to-speech");
    const tag = speechBcp47(lang);
    const exact = await TextToSpeech.isLanguageSupported({ lang: tag });
    if (exact.supported) return true;
    const short = await TextToSpeech.isLanguageSupported({ lang });
    return short.supported;
  } catch {
    return false;
  }
}

export async function speakNative(text: string, lang: Lang): Promise<boolean> {
  const trimmed = text.trim();
  if (!trimmed) return false;
  try {
    const { TextToSpeech } = await import("@capacitor-community/text-to-speech");
    const tag = speechBcp47(lang);
    const supported = await TextToSpeech.isLanguageSupported({ lang: tag });
    const use = supported.supported ? tag : lang;
    await TextToSpeech.stop();
    await TextToSpeech.speak({ text: trimmed, lang: use, rate: 0.95, pitch: 1.0, volume: 1.0 });
    return true;
  } catch {
    return false;
  }
}

export async function stopNative(): Promise<void> {
  try {
    const { TextToSpeech } = await import("@capacitor-community/text-to-speech");
    await TextToSpeech.stop();
  } catch {
    /* not available */
  }
}
