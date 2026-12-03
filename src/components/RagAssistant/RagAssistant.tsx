"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, Send, User, X } from "lucide-react";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const SAMPLE_QUESTIONS = [
  "How did SlotPulse avoid double bookings?",
  "What did you build at KRDS India?",
];

export function RagAssistant() {
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<ChatTurn[]>([
    {
      role: "assistant",
      content: "Hi! Ask me about my experience, projects, skills, or education.",
    },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [history, loading]);

  async function askQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setHistory((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      const data = await res.json();

      if (!res.ok || typeof data.answer !== "string") {
        setHistory((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.error || "I couldn't send that just now. Please try again.",
          },
        ]);
      } else {
        setHistory((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.answer,
          },
        ]);
      }
    } catch {
      setHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I couldn't reply just now. Please try again in a moment.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      id="portfolio-chat"
      className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {isOpen && (
        <section
          id="portfolio-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-chat-title"
          className="glass-card chat-panel-enter flex max-h-[min(70vh,36rem)] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-900/15"
        >
          <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <h2 id="portfolio-chat-title" className="text-sm font-semibold text-slate-900">
                  Ask me anything
                </h2>
                <p className="text-xs text-slate-500">About my work and experience</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-600"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50 p-3">
            {SAMPLE_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => askQuestion(question)}
                disabled={loading}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-xs text-slate-600 transition hover:border-orange-300 hover:text-orange-800 disabled:opacity-50"
              >
                {question}
              </button>
            ))}
          </div>

          <div
            aria-live="polite"
            className="min-h-40 flex-1 space-y-4 overflow-y-auto p-4"
          >
            {history.map((turn, idx) => (
              <div
                key={idx}
                className={`flex gap-2.5 ${
                  turn.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {turn.role === "assistant" && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                    <Bot className="h-4 w-4" />
                  </span>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    turn.role === "user"
                    ? "bg-orange-600 font-medium text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <div>{turn.content}</div>
                </div>

                {turn.role === "user" && (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                    <User className="h-4 w-4" />
                  </span>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2.5" role="status" aria-label="Writing a reply">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-700">
                  <Bot className="h-4 w-4" />
                </span>
                <span className="flex gap-1 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-500" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-500" />
                  <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-500" />
                </span>
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              askQuestion(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              aria-label="Ask the portfolio assistant"
              placeholder="Write a message…"
              className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-100"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-600 text-white transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "portfolio-chat-panel" : undefined}
        onClick={() => setIsOpen((open) => !open)}
        className="chat-launcher flex h-14 w-14 items-center justify-center rounded-full bg-orange-600 text-white shadow-lg shadow-orange-600/25 transition hover:scale-105 hover:bg-orange-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-600"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
