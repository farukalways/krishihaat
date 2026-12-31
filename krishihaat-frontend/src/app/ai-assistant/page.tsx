"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { authClient } from "@/lib/auth-client";

interface Message {
  id: string;
  role: "assistant" | "user";
  content: string;
  isError?: boolean;
}

const SUGGESTED_PROMPTS = [
  { icon: "🌾", text: "I need 10 kg of aromatic rice for a wedding in Dhaka" },
  { icon: "🍯", text: "Which honey batch is open and how much for 2 kg?" },
  { icon: "🥭", text: "Suggest something from Rajshahi under ৳3,000" },
  { icon: "🫙", text: "How should I store Khejur Gur at home?" },
];

const HIGHLIGHTS = [
  "🌱 Live open batches",
  "৳ Fits your budget",
  "💬 বাংলা ও English",
];

const ROLE_CARDS = {
  user: {
    title: "Your orders",
    text: "Check order status and payments from your dashboard.",
    href: "/dashboard/user/orders",
    button: "My orders",
  },
  operator: {
    title: "Your batches",
    text: "Manage your batches and see the buyers' orders.",
    href: "/dashboard/operator/my-batches",
    button: "My batches",
  },
  admin: {
    title: "Admin panel",
    text: "See users, batches, revenue and transactions.",
    href: "/dashboard/admin",
    button: "Admin dashboard",
  },
};

const INITIAL_MESSAGE: Message = {
  id: "welcome-1",
  role: "assistant",
  content:
    "আসসালামু আলাইকুম! I am the KrishiHaat Harvest Assistant. Tell me what you want to buy, how many kg and your budget, and I will find open batches that fit.",
};

export default function HarvestAssistantPage() {
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session?.user;
  const role = (session?.user as { role?: string } | undefined)?.role;
  const roleCard =
    ROLE_CARDS[role === "admin" || role === "operator" ? role : "user"];
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const chatId = useRef(0);

  // console.log("HarvestAssistantPage render", session?.user.role);

  // শুধু চ্যাট বক্স স্ক্রল হবে, পুরো পেজ নয়
  useEffect(() => {
    const box = chatRef.current;
    box?.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  const handleNewChat = () => {
    chatId.current += 1; // আগের চ্যাটের দেরিতে আসা উত্তর বাদ যাবে
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setIsLoading(false);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading || !isLoggedIn) return;

    const currentChat = chatId.current;
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: query,
    };
    const history = [...messages.slice(1).filter((m) => !m.isError), userMsg]
      .slice(-9)
      .map(({ role, content }) => ({ role, content: content.slice(0, 4000) }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    let reply: Message;
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || ""}/api/v1/ai/assistant`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
        },
      );
      if (!res.ok) throw new Error("Failed to fetch reply");
      const data = await res.json();
      if (!data.reply) throw new Error("Empty reply");
      reply = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.reply,
      };
    } catch {
      reply = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "দুঃখিত, এই মুহূর্তে উত্তর দেওয়া যাচ্ছে না। আবার চেষ্টা করুন।",
        isError: true,
      };
    }

    if (currentChat !== chatId.current) return;
    setMessages((prev) => [...prev, reply]);
    setIsLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage();
  };

  return (
    <PageShell tone="white">
      <main className="min-h-screen bg-mist pb-16 font-sans text-ink">
        {/* Banner */}
        <div className="relative overflow-hidden bg-gradient-to-br from-ds via-pg to-gold text-white">
          <div
            className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-gold/40 blur-2xl"
            aria-hidden="true"
          />
          <svg
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full"
            viewBox="0 0 1200 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 70c200-30 400-30 600-8s400 20 600-6v44H0z"
              fill="#C48C08"
              fillOpacity="0.45"
            />
            <path
              d="M0 86c240-20 480-16 700 0s340 12 500-4v18H0z"
              fill="#F7F8F5"
            />
          </svg>

          <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6">
            <p className="inline-block rounded-full bg-gold px-4 py-1 text-sm font-bold text-ds">
              এআই ফসল সহকারী
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              AI Harvest <span className="text-gold">Assistant</span>
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-white/90">
              Ask in plain words. The assistant reads the batches that are open
              right now and recommends the ones that fit your need and budget.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-sm font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-8 px-4 pt-8 sm:px-6 lg:grid-cols-[1fr_320px]">
          {/* Chat */}
          <section
            className="flex h-[620px] flex-col overflow-hidden rounded-[28px] bg-white shadow-xl shadow-pg/10 ring-1 ring-pg/20"
            aria-label="Chat with the assistant"
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-pg to-ds px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display font-semibold ring-4 ring-gold/30">
                  AI
                </span>
                <div>
                  <p className="font-semibold">Harvest Assistant</p>
                  <p className="text-xs text-white/80">
                    {isPending
                      ? "Checking login…"
                      : isLoggedIn
                        ? "● Connected to live harvest batches"
                        : "Log in to chat"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleNewChat}
                className="rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-ds transition hover:bg-white"
              >
                New chat
              </button>
            </div>

            <div
              ref={chatRef}
              className="flex-1 space-y-4 overflow-y-auto bg-gradient-to-b from-gold/10 to-pg/5 p-5"
              aria-live="polite"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`max-w-[85%] whitespace-pre-line break-words rounded-3xl px-4 py-3 text-sm shadow-sm sm:text-base ${
                      msg.role === "user"
                        ? "rounded-br-md bg-pg text-white"
                        : "rounded-bl-md border-l-4 border-gold bg-white text-ink"
                    }`}
                  >
                    {msg.content}
                  </p>
                </div>
              ))}

              {isLoading && (
                <div
                  className="flex w-fit items-center gap-1.5 rounded-3xl rounded-bl-md bg-white px-4 py-4 shadow-sm"
                  role="status"
                  aria-label="Thinking"
                >
                  <span className="h-2 w-2 animate-bounce rounded-full bg-pg" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-gold [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-pg [animation-delay:300ms]" />
                </div>
              )}
            </div>

            <div className="border-t border-line bg-white p-4 text-sm">
              {isLoggedIn ? (
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 sm:gap-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    maxLength={1000}
                    aria-label="Your question"
                    placeholder="Ask about available batches, prices, or storage..."
                    className="min-w-0 flex-1 rounded-full border-2 border-pg/20 bg-mist px-4 py-2.5 text-ink outline-none transition placeholder:text-slate focus:border-gold focus:bg-white"
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className="rounded-full bg-gold px-6 py-3 font-bold text-ds transition hover:bg-pg hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Send
                  </button>
                </form>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-slate">
                    {isPending
                      ? "Loading…"
                      : "Log in with a user account to chat."}
                  </span>
                  {!isPending && (
                    <Link
                      href="/login"
                      className="rounded-full bg-gold px-5 py-2 font-bold text-ds"
                    >
                      Log in
                    </Link>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="rounded-[28px] bg-white p-5 shadow-lg shadow-pg/10 ring-1 ring-line">
              <p className="font-display text-xl font-semibold text-pg">
                Try asking
              </p>
              <div className="mt-3 space-y-2">
                {SUGGESTED_PROMPTS.map(({ icon, text }) => (
                  <button
                    key={text}
                    type="button"
                    disabled={!isLoggedIn || isLoading}
                    onClick={() => handleSendMessage(text)}
                    className="flex w-full gap-3 rounded-2xl border border-gold/30 bg-gold/10 px-3 py-3 text-left text-sm transition hover:border-pg hover:bg-pg/10 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span aria-hidden="true">{icon}</span>
                    {text}
                  </button>
                ))}
              </div>
            </div>

            {isLoggedIn && (
              <div className="rounded-[28px] bg-gradient-to-br from-pg to-ds p-5 text-white">
                <p className="font-display text-lg font-semibold text-gold">
                  {roleCard.title}
                </p>
                <p className="mt-1 text-sm text-white/85">{roleCard.text}</p>
                <Link
                  href={roleCard.href}
                  className="mt-3 inline-block rounded-full bg-gold px-5 py-2 text-sm font-bold text-ds"
                >
                  {roleCard.button}
                </Link>
              </div>
            )}
          </aside>
        </div>
      </main>
    </PageShell>
  );
}
