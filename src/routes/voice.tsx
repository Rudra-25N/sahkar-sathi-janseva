import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Mic, Square, Volume2 } from "lucide-react";
import { useState } from "react";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { PageHeading } from "@/components/PageHeading";
import { Button } from "@/components/ui/button";
import { useVoice } from "@/hooks/use-voice";
import { useLanguage } from "@/i18n/LanguageContext";
import { answerText, matchTopic } from "@/lib/chatbot";
import type { TopicId } from "@/lib/chatbot";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/voice")({
  head: () => ({
    meta: [
      { title: "Voice Assistance | Sahkar Saathi" },
      {
        name: "description",
        content:
          "Speak your question in Gujarati, Hindi or English and hear the answer read aloud.",
      },
      { property: "og:title", content: "Voice Assistance | Sahkar Saathi" },
      {
        property: "og:description",
        content: "Ask by voice and listen to answers in Gujarati, Hindi or English.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: VoicePage,
});

const EXAMPLES = ["pmfby", "laws", "loan"] as const;

function VoicePage() {
  const { t, speechLang } = useLanguage();
  const voice = useVoice(speechLang);
  const [heard, setHeard] = useState<string | null>(null);
  const [topic, setTopic] = useState<TopicId | null>(null);

  const answer = topic ? answerText(t, topic) : null;

  function handleMic() {
    if (voice.listening) {
      voice.stopListening();
      return;
    }
    voice.stopSpeaking();
    voice.startListening((text) => {
      const matched = matchTopic(text);
      setHeard(text);
      setTopic(matched);
      voice.speak("voice-answer", answerText(t, matched));
    });
  }

  const errorMessage =
    voice.error === "novoice"
      ? t.voice.noVoice
      : voice.error === "denied"
        ? t.voice.micDenied
        : voice.error === "failed"
          ? t.voice.micFailed
          : null;

  const readingAnswer = voice.speakingId === "voice-answer";
  const readingSample = voice.speakingId === "voice-sample";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <PageHeading title={t.voice.title} intro={t.voice.intro} />

      <section className="rounded-lg border border-border bg-card p-6">
        <p className="text-sm font-medium">{t.voice.chooseLanguage}</p>
        <LanguageSwitcher className="mt-2" />

        {voice.micSupported === false ? (
          <div
            role="status"
            className="mt-5 rounded-md border border-border bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground"
          >
            <p>{t.voice.notSupported}</p>
            <Button asChild variant="outline" size="sm" className="mt-3">
              <Link to="/chatbot">
                <MessageCircle />
                {t.voice.goToChat}
              </Link>
            </Button>
          </div>
        ) : (
          <div className="mt-6 flex flex-col items-center text-center">
            <button
              type="button"
              onClick={handleMic}
              disabled={voice.micSupported === null}
              aria-label={voice.listening ? t.voice.stop : t.voice.start}
              className={cn(
                "flex size-24 cursor-pointer items-center justify-center rounded-full text-primary-foreground transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                voice.listening ? "bg-destructive" : "bg-primary hover:bg-primary/90",
              )}
            >
              {voice.listening ? <Square className="size-9" /> : <Mic className="size-10" />}
            </button>
            <p className="mt-3 font-medium">{voice.listening ? t.voice.stop : t.voice.start}</p>
            <p role="status" className="mt-1 text-sm text-muted-foreground">
              {voice.listening ? t.voice.listening : t.voice.idle}
            </p>
          </div>
        )}

        {errorMessage && (
          <p role="alert" className="mt-4 rounded-md border border-border bg-secondary p-3 text-sm">
            {errorMessage}
          </p>
        )}

        {heard && answer && (
          <div className="mt-6 space-y-3">
            <div className="rounded-md bg-primary p-4 text-primary-foreground">
              <p className="text-xs font-semibold opacity-80">{t.voice.heard}</p>
              <p className="mt-1 break-words">{heard}</p>
            </div>
            <div className="rounded-md bg-secondary p-4">
              <p className="text-xs font-semibold text-primary">{t.voice.answer}</p>
              <p className="mt-1 text-sm leading-relaxed">{answer}</p>
              {voice.speechSupported && (
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() =>
                    readingAnswer ? voice.stopSpeaking() : voice.speak("voice-answer", answer)
                  }
                >
                  {readingAnswer ? <Square /> : <Volume2 />}
                  {readingAnswer ? t.voice.stopReading : t.voice.readAloud}
                </Button>
              )}
            </div>
          </div>
        )}
      </section>

      <section className="mt-4 rounded-lg border border-border bg-card p-6">
        <h2 className="text-lg font-semibold">{t.voice.sampleTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t.voice.sampleText}</p>
        {voice.speechSupported === false ? (
          <p role="status" className="mt-3 rounded-md bg-secondary p-3 text-sm">
            {t.voice.ttsNotSupported}
          </p>
        ) : (
          <Button
            className="mt-3"
            disabled={voice.speechSupported === null}
            onClick={() =>
              readingSample
                ? voice.stopSpeaking()
                : voice.speak("voice-sample", t.chat.answers.greeting)
            }
          >
            {readingSample ? <Square /> : <Volume2 />}
            {readingSample ? t.voice.stopReading : t.voice.playSample}
          </Button>
        )}
      </section>

      <section className="mt-4 rounded-lg border border-border bg-secondary p-6">
        <h2 className="text-lg font-semibold">{t.voice.examplesTitle}</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {EXAMPLES.map((example) => (
            <li key={example}>{t.chat.suggestions[example]}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
