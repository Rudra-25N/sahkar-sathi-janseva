import { useCallback, useEffect, useRef, useState } from "react";

// Minimal typings for the browser speech recognition API (not in the standard DOM types).
interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface RecognitionErrorEvent {
  error: string;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionResultEvent) => void) | null;
  onerror: ((event: RecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}
type RecognitionCtor = new () => Recognition;

function getRecognitionCtor(): RecognitionCtor | null {
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export type VoiceError = "denied" | "failed" | "novoice";

/**
 * Speech-to-text and text-to-speech for the given language (e.g. "gu-IN").
 * `micSupported` / `speechSupported` are null until checked in the browser.
 */
export function useVoice(speechLang: string) {
  const [micSupported, setMicSupported] = useState<boolean | null>(null);
  const [speechSupported, setSpeechSupported] = useState<boolean | null>(null);
  const [listening, setListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [error, setError] = useState<VoiceError | null>(null);
  const recognitionRef = useRef<Recognition | null>(null);

  useEffect(() => {
    setMicSupported(getRecognitionCtor() !== null);
    const hasSpeech = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
    setSpeechSupported(hasSpeech);
    if (hasSpeech) window.speechSynthesis.getVoices(); // start loading the voice list
    return () => {
      recognitionRef.current?.abort();
      if (hasSpeech) window.speechSynthesis.cancel();
    };
  }, []);

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop();
  }, []);

  const startListening = useCallback(
    (onText: (text: string) => void) => {
      const Ctor = getRecognitionCtor();
      if (!Ctor) return;
      setError(null);
      recognitionRef.current?.abort();
      const recognition = new Ctor();
      recognition.lang = speechLang;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.onresult = (event) => {
        const text = event.results[0]?.[0]?.transcript.trim();
        if (text) onText(text);
      };
      recognition.onerror = (event) => {
        if (event.error === "aborted") return;
        setError(
          event.error === "not-allowed" || event.error === "service-not-allowed"
            ? "denied"
            : "failed",
        );
      };
      recognition.onend = () => {
        setListening(false);
        recognitionRef.current = null;
      };
      recognitionRef.current = recognition;
      try {
        recognition.start();
        setListening(true);
      } catch {
        setError("failed");
        setListening(false);
      }
    },
    [speechLang],
  );

  const stopSpeaking = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      if (!("speechSynthesis" in window)) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      setError(null);
      const prefix = speechLang.slice(0, 2).toLowerCase();
      const voices = synth.getVoices();
      const voice = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
      // Voices are listed but none can read this language: say so instead of staying silent.
      if (voices.length > 0 && !voice) {
        setSpeakingId(null);
        setError("novoice");
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = speechLang;
      if (voice) utterance.voice = voice;
      utterance.rate = 0.95;
      utterance.onend = () => setSpeakingId((current) => (current === id ? null : current));
      utterance.onerror = () => setSpeakingId((current) => (current === id ? null : current));
      setSpeakingId(id);
      synth.speak(utterance);
    },
    [speechLang],
  );

  return {
    micSupported,
    speechSupported,
    listening,
    speakingId,
    error,
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  };
}
