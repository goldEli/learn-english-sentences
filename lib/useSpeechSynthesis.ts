"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type PlaybackStatus = "idle" | "playing" | "error";

export interface SpeechOptions {
  text: string;
  voiceHint?: string;
  rate?: number;
}

export interface SpeechControls {
  status: PlaybackStatus;
  voices: SpeechSynthesisVoice[];
  play: (options?: Partial<SpeechOptions>) => void;
  stop: () => void;
  replay: () => void;
  supportsSpeech: boolean;
  error?: string;
  setOptions: (options: Partial<SpeechOptions>) => void;
}

const DEFAULT_OPTIONS: SpeechOptions = {
  text: "",
  rate: 1
};

export function useSpeechSynthesis(initial: SpeechOptions): SpeechControls {
  const [status, setStatus] = useState<PlaybackStatus>("idle");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [error, setError] = useState<string | undefined>();
  const optionsRef = useRef<SpeechOptions>({ ...DEFAULT_OPTIONS, ...initial });
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const synthesis = useMemo(() => (typeof window !== "undefined" ? window.speechSynthesis : undefined), []);
  const supportsSpeech = Boolean(synthesis);

  const loadVoices = useCallback(() => {
    if (!synthesis) return;
    const available = synthesis.getVoices();
    if (available.length > 0) {
      setVoices(available.filter((voice) => voice.lang.startsWith("en")));
    }
  }, [synthesis]);

  useEffect(() => {
    if (!supportsSpeech) {
      setError("Speech synthesis is unavailable in this browser.");
      return;
    }
    loadVoices();
    synthesis?.addEventListener("voiceschanged", loadVoices);
    return () => {
      synthesis?.removeEventListener("voiceschanged", loadVoices);
    };
  }, [loadVoices, supportsSpeech, synthesis]);

  const selectVoice = useCallback(
    (hint?: string) => {
      if (!hint) return voices[0];
      return voices.find((voice) => voice.voiceURI === hint || voice.name === hint) ?? voices[0];
    },
    [voices]
  );

  const stop = useCallback(() => {
    utteranceRef.current?.removeEventListener("end", handleEndRef.current);
    utteranceRef.current?.removeEventListener("error", handleErrorRef.current);
    if (synthesis?.speaking) {
      synthesis.cancel();
    }
    setStatus("idle");
  }, [synthesis]);

  const handleEndRef = useRef<(this: SpeechSynthesisUtterance, ev: SpeechSynthesisEvent) => void>(() => undefined);
  const handleErrorRef = useRef<(this: SpeechSynthesisUtterance, ev: SpeechSynthesisErrorEvent) => void>(() => undefined);

  const play = useCallback(
    (overrides: Partial<SpeechOptions> = {}) => {
      if (!supportsSpeech) {
        setError("Speech synthesis is unavailable in this browser.");
        return;
      }
      const opts = { ...optionsRef.current, ...overrides };
      optionsRef.current = opts;
      if (!opts.text) {
        setError("No sentence available to play.");
        return;
      }

      stop();

      const utterance = new SpeechSynthesisUtterance(opts.text);
      utterance.lang = "en-US";
      utterance.rate = opts.rate ?? 1;
      const voice = selectVoice(opts.voiceHint);
      if (voice) {
        utterance.voice = voice;
      }

      const handleEnd = () => {
        setStatus("idle");
      };
      const handleError = (event: SpeechSynthesisErrorEvent) => {
        console.error("Speech synthesis error", event.error);
        setStatus("error");
        setError("Audio playback failed; displaying text prompt instead.");
      };

      handleEndRef.current = handleEnd;
      handleErrorRef.current = handleError;
      utterance.addEventListener("end", handleEnd);
      utterance.addEventListener("error", handleError);

      utteranceRef.current = utterance;
      try {
        synthesis?.speak(utterance);
        setStatus("playing");
        setError(undefined);
      } catch (err) {
        console.error("Unable to start speech synthesis", err);
        setStatus("error");
        setError("Audio playback failed; displaying text prompt instead.");
      }
    },
    [selectVoice, stop, supportsSpeech, synthesis]
  );

  const replay = useCallback(() => {
    play();
  }, [play]);

  const setOptions = useCallback((options: Partial<SpeechOptions>) => {
    optionsRef.current = { ...optionsRef.current, ...options };
  }, []);

  useEffect(() => () => stop(), [stop]);

  return {
    status,
    voices,
    play,
    stop,
    replay,
    supportsSpeech,
    error,
    setOptions
  };
}
