import { createFileRoute } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  Info,
  Landmark,
  MessageSquareWarning,
  Mic,
  PiggyBank,
  Send,
  Sprout,
  Square,
  Trash2,
  Volume2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useVoice } from "@/hooks/use-voice";
import { useLanguage } from "@/i18n/LanguageContext";
import { answerText, CATEGORIES, FOLLOW_UPS, matchTopic, questionText } from "@/lib/chatbot";
import type { CategoryId, SuggestionTopic, TopicId } from "@/lib/chatbot";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chatbot")({
  head: () => ({
    meta: [
      { title: "Chatbot | Sahkar Saathi" },
      {
        name: "description",
        content:
          "Prototype chatbot with demo answers on cooperative laws, schemes, PMFBY and financial literacy in Gujarati, Hindi and English.",
      },
      { property: "og:title", content: "Chatbot | Sahkar Saathi" },
      {
        property: "og:description",
        content: "Ask about cooperative laws, schemes, crop insurance and money in three languages.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ChatbotPage,
});

// Bot answers and suggestion questions are stored by topic, not as text,
// so the whole conversation follows the selected language.
type Message =
  | { id: number; role: "bot"; topic: TopicId | "welcome" }
  | { id: number; role: "user"; text: string }
  | { id: number; role: "user"; suggestion: SuggestionTopic };

const WELCOME: Message = { id: 0, role: "bot", topic: "welcome" };
const MAX_QUESTION_LENGTH = 300;

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  laws: BookOpen,
  schemes: Landmark,
  pmfby: Sprout,
  pacs: Building2,
  finance: PiggyBank,
  grievance: MessageSquareWarning,
};

const CHIP =
  "cursor-pointer rounded-full border border-border bg-card px-3 py-1.5 text-left text-sm text-foreground transition-colors hover:border-primary hover:bg-secondary";

function ChatbotPage() {
  const { t, speechLang } = useLanguage();
  const x = t.extra.chat;
  const voice = useVoice(speechLang);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState<CategoryId>("laws");
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);

  const last = messages[messages.length - 1];
  const lastTopic = last?.role === "bot" && last.topic !== "welcome" ? last.topic : undefined;
  // Voice input answers later, so it reads the latest topic from a ref.
  const lastTopicRef = useRef(lastTopic);
  lastTopicRef.current = lastTopic;

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages]);

  function ask(question: { text: string } | { suggestion: SuggestionTopic }) {
    const topic =
      "suggestion" in question
        ? question.suggestion
        : matchTopic(question.text, lastTopicRef.current);
    const userId = nextId.current++;
    const botId = nextId.current++;
    setMessages((current) => [
      ...current,
      { id: userId, role: "user", ...question },
      { id: botId, role: "bot", topic },
    ]);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const text = input.trim().slice(0, MAX_QUESTION_LENGTH);
    if (!text) return;
    ask({ text });
    setInput("");
  }

  function clearChat() {
    voice.stopSpeaking();
    setMessages([WELCOME]);
  }

  const voiceMessage =
    voice.error === "novoice"
      ? t.voice.noVoice
      : voice.error === "denied"
        ? t.voice.micDenied
        : voice.error === "failed"
          ? t.voice.micFailed
          : voice.listening
            ? t.chat.listening
            : voice.micSupported === false
              ? t.voice.notSupported
              : null;

  const samples = CATEGORIES.find((item) => item.id === category)?.topics ?? [];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold sm:text-3xl">{t.chat.title}</h1>
        <Button variant="outline" size="sm" onClick={clearChat}>
          <Trash2 />
          {t.chat.clear}
        </Button>
      </div>

      <p className="mt-3 flex gap-2 rounded-md border border-border bg-secondary p-3 text-sm text-secondary-foreground">
        <Info className="mt-0.5 size-4 shrink-0" />
        <span>{t.chat.prototypeNote}</span>
      </p>

      <div
        ref={listRef}
        role="log"
        aria-live="polite"
        className="mt-4 h-[24rem] space-y-3 overflow-y-auto rounded-lg border border-border bg-card p-4"
      >
        {messages.map((message) => {
          const isBot = message.role === "bot";
          const text = isBot
            ? answerText(t, message.topic)
            : "suggestion" in message
              ? questionText(t, message.suggestion)
              : message.text;
          const speakId = `chat-${message.id}`;
          const speaking = voice.speakingId === speakId;
          return (
            <div key={message.id} className={cn("flex", isBot ? "justify-start" : "justify-end")}>
              <div
                data-role={message.role}
                className={cn(
                  "max-w-[85%] rounded-lg px-4 py-2.5 text-sm leading-relaxed",
                  isBot ? "bg-secondary text-foreground" : "bg-primary text-primary-foreground",
                )}
              >
                <p className="mb-1 text-xs font-semibold opacity-80">
                  {isBot ? t.chat.bot : t.chat.you}
                </p>
                <p className="whitespace-pre-wrap break-words">{text}</p>
                {isBot && voice.speechSupported && (
                  <button
                    type="button"
                    onClick={() => (speaking ? voice.stopSpeaking() : voice.speak(speakId, text))}
                    className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded border border-border bg-background px-2 py-1 text-xs font-medium text-primary hover:bg-accent"
                  >
                    {speaking ? <Square className="size-3" /> : <Volume2 className="size-3" />}
                    {speaking ? t.chat.stop : t.chat.listen}
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {lastTopic && (
          <div data-testid="follow-ups">
            <p className="text-xs font-semibold text-muted-foreground">{x.followUpTitle}</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {FOLLOW_UPS[lastTopic].map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => ask({ suggestion: topic })}
                  className={CHIP}
                >
                  {questionText(t, topic)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={t.chat.placeholder}
          aria-label={t.chat.placeholder}
          maxLength={MAX_QUESTION_LENGTH}
          className="h-11 min-w-0 flex-1 text-base"
        />
        {voice.micSupported && (
          <Button
            type="button"
            variant={voice.listening ? "destructive" : "outline"}
            className="size-11 shrink-0"
            aria-label={voice.listening ? t.chat.micStop : t.chat.micStart}
            title={voice.listening ? t.chat.micStop : t.chat.micStart}
            onClick={() =>
              voice.listening
                ? voice.stopListening()
                : voice.startListening((text) => ask({ text: text.slice(0, MAX_QUESTION_LENGTH) }))
            }
          >
            {voice.listening ? <Square /> : <Mic />}
          </Button>
        )}
        <Button type="submit" className="h-11 shrink-0 px-5" disabled={!input.trim()}>
          <Send />
          {t.chat.send}
        </Button>
      </form>

      {voiceMessage && (
        <p role="status" className="mt-2 text-sm text-muted-foreground">
          {voiceMessage}
        </p>
      )}

      <section className="mt-6 rounded-lg border border-border bg-card p-4">
        <h2 className="text-base font-semibold">{x.categoriesTitle}</h2>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {CATEGORIES.map(({ id }) => {
            const Icon = CATEGORY_ICONS[id];
            const active = id === category;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(id)}
                className={cn(
                  "flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary hover:bg-secondary",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span className="min-w-0 break-words">{x.categories[id]}</span>
              </button>
            );
          })}
        </div>
        <h3 className="mt-4 text-sm font-semibold text-muted-foreground">
          {t.chat.suggestionsTitle}
        </h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {samples.map((topic) => (
            <button key={topic} type="button" onClick={() => ask({ suggestion: topic })} className={CHIP}>
              {questionText(t, topic)}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
