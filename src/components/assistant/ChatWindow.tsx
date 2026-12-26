"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SendHorizontal, X } from "lucide-react";
import { apiFetch } from "@/lib/api";

type Props = {
  open: boolean;
  onClose: () => void;
};

type Message = {
  role: "user" | "assistant";
  text: string;
};

const suggestions = [
  "Is a greasy pizza box recyclable?",
  "Which category is a shampoo bottle?",
  "How is glass recycled?",
  "How do I request a pickup?",
];

const pages = [
  { name: "Payments", href: "/dashboard/payments", label: "Open payments" },
  { name: "My requests", href: "/dashboard/requests", label: "Open my requests" },
  {
    name: "Request pickup",
    href: "/dashboard/request-pickup",
    label: "Request pickup",
  },
];

const answerClass =
  "max-w-[86%] self-start rounded-2xl rounded-tl-sm px-4 py-3 whitespace-pre-line wrap-anywhere";

export default function ChatWindow({ open, onClose }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: "end" });
  }, [open, messages, loading, error]);

  const getAnswer = async (conversation: Message[]) => {
    setMessages(conversation);
    setError("");
    setLoading(true);
    try {
      const { reply } = await apiFetch<{ reply: string }>("/assistant", {
        method: "POST",
        body: JSON.stringify({ messages: conversation }),
      });
      setMessages([...conversation, { role: "assistant", text: reply }]);
    } catch (error) {
      setError((error as Error).message);
    }
    setLoading(false);
  };

  const askQuestion = (text: string) => {
    if (!text.trim() || loading) return;
    setDraft("");
    getAnswer([...messages, { role: "user", text: text.trim() }]);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    askQuestion(draft);
  };

  if (!open) return null;

  const lastMessage = messages[messages.length - 1];
  const linkedPages =
    lastMessage?.role === "assistant"
      ? pages.filter(({ name }) => lastMessage.text.includes(name))
      : [];

  return (
    <section
      role="dialog"
      aria-label="Recycling assistant"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-white text-forest shadow-2xl sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(680px,calc(100dvh-48px))] sm:w-[410px] sm:rounded-[20px]"
    >
      <header className="flex items-center gap-3 bg-forest px-4.5 py-4 text-soft">
        <span className="flex size-10.5 shrink-0 items-center justify-center rounded-xl bg-lime">
          <Image src="/logo-dark.svg" alt="" width={30} height={30} />
        </span>
        <div className="flex-1 leading-tight">
          <h2 className="text-[17px]">Recycling assistant</h2>
          <p className="mt-0.5 text-[13px] text-haze">Automated answers</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="flex size-11 cursor-pointer items-center justify-center rounded-xl bg-pine"
        >
          <X size={20} />
        </button>
      </header>

      <div
        aria-live="polite"
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4.5 py-5"
      >
        <p className={`${answerClass} bg-line/60`}>
          Hi! Ask me what you can recycle, how to prepare it, or how a pickup
          works.
        </p>

        {messages.length === 0 && (
          <div className="mt-1.5 grid gap-2">
            {suggestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => askQuestion(question)}
                className="min-h-12 cursor-pointer rounded-xl border border-edge px-4 py-2.5 text-left font-bold hover:bg-soft"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        {messages.map((message, index) =>
          message.role === "user" ? (
            <p
              key={index}
              className="max-w-[82%] self-end rounded-2xl rounded-tr-sm bg-forest px-4 py-3 wrap-anywhere text-soft"
            >
              {message.text}
            </p>
          ) : (
            <p key={index} className={`${answerClass} bg-line/60`}>
              {message.text}
            </p>
          )
        )}

        {linkedPages.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {linkedPages.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className="flex h-11 items-center rounded-xl border border-edge px-4 text-[15px] font-bold hover:bg-soft"
              >
                {label}
              </Link>
            ))}
          </div>
        )}

        {loading && (
          <div
            role="status"
            aria-label="The assistant is typing"
            className="self-start rounded-2xl rounded-tl-sm bg-line/60 px-4 py-3"
          >
            <span className="loading loading-dots loading-md" />
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="max-w-[86%] self-start rounded-2xl rounded-tl-sm bg-peach p-4 text-rust"
          >
            <b className="block">I couldn’t answer that just now.</b>
            {error}
            <button
              type="button"
              onClick={() => getAnswer(messages)}
              className="mt-3 block h-11 cursor-pointer rounded-xl border border-edge bg-white px-5 text-[15px] font-bold text-forest"
            >
              Try again
            </button>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2.5 border-t border-line p-3.5"
      >
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label="Your question"
          placeholder="Ask about recycling"
          maxLength={500}
          autoComplete="off"
          className="h-12.5 min-w-0 flex-1 rounded-xl border border-edge bg-white px-3.5 text-base outline-offset-2 focus:outline-2 focus:outline-forest"
        />
        <button
          type="submit"
          disabled={loading || !draft.trim()}
          aria-label="Send"
          className="btn btn-primary size-12.5 rounded-xl p-0"
        >
          <SendHorizontal size={21} />
        </button>
      </form>
    </section>
  );
}
