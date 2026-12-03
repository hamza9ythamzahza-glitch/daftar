import { useEffect, useState } from "react";
import { Volume2 } from "lucide-react";
import { IS_ANDROID_APP } from "@/lib/app-target";
import type { Lang } from "@/lib/curriculum/types";
import {
  hasSpeechSynthesis,
  listVoices,
  pickVoice,
  speakWithWebSpeech,
  stopWebSpeech,
  type VoiceLike,
} from "@/lib/speech";
import { nativeLangSupported, speakNative, stopNative } from "@/lib/speech-native";

type Engine = { kind: "web"; voice: VoiceLike } | { kind: "native" };

export function SpeakButton({ text, lang }: { text: string; lang: Lang }) {
  const [engine, setEngine] = useState<Engine | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const trimmed = text.trim();

  useEffect(() => {
    let cancelled = false;
    let timer: number | undefined;

    function currentWeb(): Engine | null {
      if (!hasSpeechSynthesis()) return null;
      const voice = pickVoice(listVoices(), lang);
      return voice ? { kind: "web", voice } : null;
    }

    async function fallback() {
      const web = currentWeb();
      if (web) {
        if (!cancelled) setEngine(web);
        return;
      }
      if (IS_ANDROID_APP) {
        const ok = await nativeLangSupported(lang);
        if (!cancelled) setEngine(ok ? { kind: "native" } : null);
        return;
      }
      if (!cancelled) setEngine(null);
    }

    const immediate = currentWeb();
    if (immediate) {
      setEngine(immediate);
      return;
    }

    if (hasSpeechSynthesis()) {
      const onVoices = () => {
        if (currentWeb()) {
          window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
          if (timer !== undefined) window.clearTimeout(timer);
          void fallback();
        }
      };
      window.speechSynthesis.addEventListener("voiceschanged", onVoices);
      timer = window.setTimeout(() => {
        window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
        void fallback();
      }, 1500);
      return () => {
        cancelled = true;
        window.speechSynthesis.removeEventListener("voiceschanged", onVoices);
        if (timer !== undefined) window.clearTimeout(timer);
      };
    }

    void fallback();
    return () => {
      cancelled = true;
    };
  }, [lang]);

  if (!trimmed || !engine) return null;

  async function toggle() {
    const current = engine;
    if (!current) return;
    if (speaking) {
      stopWebSpeech();
      await stopNative();
      setSpeaking(false);
      return;
    }
    setSpeaking(true);
    try {
      if (current.kind === "web") {
        const ok = speakWithWebSpeech(trimmed, lang, current.voice, () => setSpeaking(false));
        if (!ok) setSpeaking(false);
        return;
      }
      const ok = await speakNative(trimmed, lang);
      setSpeaking(false);
      if (!ok) return;
    } catch {
      setSpeaking(false);
    }
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        void toggle();
      }}
      aria-label="استمع"
      title="استمع"
      aria-pressed={speaking}
      className={`inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-transparent text-terra hover:border-terra/40 hover:bg-terra-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terra ${
        speaking ? "bg-terra-soft" : ""
      }`}
    >
      <Volume2 className="size-4" aria-hidden />
    </button>
  );
}
