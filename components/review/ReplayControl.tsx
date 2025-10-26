"use client";

import { useCallback, useEffect } from "react";
import { ReplayShortcut } from "../dictation/ReplayShortcut";
import { useSpeechSynthesis } from "../../lib/useSpeechSynthesis";

interface ReplayControlProps {
  text: string;
  voiceHint?: string;
}

export function ReplayControl({ text, voiceHint }: ReplayControlProps) {
  const speech = useSpeechSynthesis({ text });

  useEffect(() => {
    speech.setOptions({ text, voiceHint });
  }, [speech, text, voiceHint]);

  const handleReplay = useCallback(() => {
    if (!text) return;
    speech.play({ text, voiceHint });
  }, [speech, text, voiceHint]);

  return (
    <div className="space-y-2">
      <ReplayShortcut onReplay={handleReplay} onRetry={() => {}} />
      {!speech.supportsSpeech || speech.error ? (
        <p className="text-xs text-slate-400">
          Audio unavailable. Read the sentence text instead.
        </p>
      ) : null}
    </div>
  );
}
