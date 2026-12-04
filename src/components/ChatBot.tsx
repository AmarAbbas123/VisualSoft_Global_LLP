"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  X,
  Send,
  RotateCcw,
  ArrowUpRight,
  MessageCircleMore,
  Sparkles,
  Cpu,
  Layers,
  MapPin,
  FileText,
} from "lucide-react";
import { getSavedLanguage, SupportedLang } from "./GoogleTranslateProvider";

interface ActionLink {
  label: string;
  href: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: ActionLink[];
  timestamp?: string;
}

function getTimeLabel(): string {
  try {
    return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "Now";
  }
}

function getWelcomeMessage(lang: SupportedLang): ChatMessage {
  if (lang === "ar") {
    return {
      id: "welcome-ar",
      role: "assistant",
      content:
        "مرحباً بك في **VisualSoft Global**! أنا مساعدك الذكي للإجابة عن حلولنا الهندسية، منصة **Omnia** للمواقف الذكية، أو بدء مشروع جديد. كيف يمكنني خدمتك اليوم؟",
      timestamp: getTimeLabel(),
    };
  }
  return {
    id: "welcome-en",
    role: "assistant",
    content:
      "Hello! I am **VisualSoft AI**. I can answer questions about our enterprise software engineering, **Omnia Intelligent Suite**, industry platforms, or help you start a project.",
    timestamp: getTimeLabel(),
  };
}

function getQuickPrompts(lang: SupportedLang) {
  if (lang === "ar") {
    return [
      { icon: Cpu, label: "ما هي منصة Omnia؟", query: "ما هي منصة Omnia وكيف تعمل؟" },
      { icon: Layers, label: "خدمات البرمجيات والسحابة", query: "ما هي خدمات VisualSoft البرمجية والسحابية؟" },
      { icon: MapPin, label: "عنوان المكتب والتواصل", query: "أين يقع مكتبكم وكيف أتواصل معكم؟" },
      { icon: FileText, label: "طلب عرض سعر أو استشارة", query: "كيف أطلب عرض سعر أو استشارة لمشروع جديد؟" },
    ];
  }
  return [
    { icon: Cpu, label: "What is Omnia Suite?", query: "Tell me about Omnia Suite smart parking and surveillance" },
    { icon: Layers, label: "Software & Cloud Services", query: "What software engineering services do you offer?" },
    { icon: MapPin, label: "Office & Contact Info", query: "Where is your office located and how do I contact you?" },
    { icon: FileText, label: "Request a Proposal / Quote", query: "How can I request a project proposal or consultation?" },
  ];
}

function renderFormattedText(text: string) {
  const lines = text.split("\n").filter((l) => l.trim().length > 0);
  return lines.map((line, lineIdx) => {
    const isBullet = line.trim().startsWith("•");
    const cleanLine = isBullet ? line.trim().slice(1).trim() : line;
    const parts = cleanLine.split(/(\*\*[^*]+\*\*)/g);

    const renderedParts = parts.map((part, idx) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={idx}>{part}</React.Fragment>
      )
    );

    if (isBullet) {
      return (
        <span key={lineIdx} className="mt-1.5 flex items-start gap-2 text-slate-700">
          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#233DFF]" />
          <span className="flex-1">{renderedParts}</span>
        </span>
      );
    }

    return (
      <span key={lineIdx} className={lineIdx > 0 ? "mt-2 block text-slate-700" : "block text-slate-700"}>
        {renderedParts}
      </span>
    );
  });
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<SupportedLang>("en");
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getWelcomeMessage("en")]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const current = getSavedLanguage();
    setLang(current);
    setMessages([getWelcomeMessage(current)]);
    setSuggestions([]);

    const onLangChange = (e: Event) => {
      const next = (e as CustomEvent<{ lang?: SupportedLang }>).detail?.lang;
      if (next) {
        setLang(next);
        setMessages([getWelcomeMessage(next)]);
        setSuggestions([]);
      }
    };
    window.addEventListener("vs-lang-change", onLangChange);
    return () => window.removeEventListener("vs-lang-change", onLangChange);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 150);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: getTimeLabel(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = (await res.json()) as {
        reply?: string;
        links?: ActionLink[];
        suggestions?: string[];
      };

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content:
          data.reply ||
          (lang === "ar"
            ? "عذراً، لم أتمكن من معالجة رسالتك حالياً. يمكنك التواصل معنا مباشرة عبر صفحة الاتصال."
            : "Sorry, I couldn't process that right now. Please reach out via our Contact page."),
        links: data.links,
        timestamp: getTimeLabel(),
      };

      setMessages((prev) => [...prev, botMsg]);
      setSuggestions(Array.isArray(data.suggestions) ? data.suggestions : []);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content:
            lang === "ar"
              ? "حدث خطأ مؤقت في الاتصال. تواصل معنا مباشرة على +92 327 6489 742 أو info@visualsoftglobal.com."
              : "Temporary connection issue. Reach us directly at +92 327 6489 742 or info@visualsoftglobal.com.",
          links: [{ label: lang === "ar" ? "صفحة التواصل" : "Contact Page", href: "/contact" }],
          timestamp: getTimeLabel(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([getWelcomeMessage(lang)]);
    setSuggestions([]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const isFreshChat = messages.length === 1 && !loading;
  const quickPrompts = getQuickPrompts(lang);

  return (
    <aside aria-label="VisualSoft AI Assistant" className="notranslate" translate="no">
      {/* High-End Floating Chat Dialog Window */}
      {open && (
        <div
          role="dialog"
          aria-label="VisualSoft AI Concierge"
          dir={lang === "ar" ? "rtl" : "ltr"}
          className="fixed z-50 flex flex-col overflow-hidden rounded-[24px] border border-slate-200/90 bg-white shadow-[0_24px_70px_-10px_rgba(7,16,33,0.32),0_0_0_1px_rgba(15,23,42,0.06)] animate-in fade-in zoom-in-95 duration-200"
          style={{
            right: "max(20px, env(safe-area-inset-right))",
            bottom: "calc(max(20px, env(safe-area-inset-bottom)) + 128px)",
            width: "min(410px, calc(100vw - 28px))",
            height: "min(600px, calc(100svh - 150px))",
          }}
        >
          {/* Header styled strictly with VisualSoft Brand Blue (#233DFF) */}
          <div
            className="flex items-center justify-between gap-3 px-4 py-3.5 text-white shrink-0"
            style={{ backgroundColor: "#233DFF" }}
          >
            {/* Left Brand Identity */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#233DFF] shadow-sm">
                <MessageCircleMore className="h-5 w-5 text-[#233DFF]" />
                {/* Active online beacon */}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400" />
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <p className="truncate text-[15px] font-bold tracking-tight text-white">
                    {lang === "ar" ? "مساعد VisualSoft الذكي" : "VisualSoft AI"}
                  </p>
                  <span className="rounded-full bg-white/20 border border-white/35 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white">
                    Enterprise
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-white/90">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  <span>
                    {lang === "ar"
                      ? "متصل الآن • استشارات فورية"
                      : "Online • Instant Technical Answers"}
                  </span>
                </p>
              </div>
            </div>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title={lang === "ar" ? "محادثة جديدة" : "New conversation"}
                aria-label={lang === "ar" ? "محادثة جديدة" : "New conversation"}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25 transition"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title={lang === "ar" ? "إغلاق" : "Close"}
                aria-label={lang === "ar" ? "إغلاق" : "Close"}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25 transition"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>

          {/* Conversation Feed */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/70 p-4">
            {/* Introductory Hero Card on Fresh Chat */}
            {isFreshChat && (
              <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#EAF2FF] text-[#233DFF]">
                    <Sparkles className="h-3.5 w-3.5" />
                  </div>
                  <h2 className="text-[13px] font-bold text-slate-900">
                    {lang === "ar"
                      ? "كيف يمكننا مساعدتك اليوم؟"
                      : "How can we assist your technology goals?"}
                  </h2>
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-slate-600">
                  {lang === "ar"
                    ? "اختر موضوعاً شائعاً أدناه أو اكتب استفسارك مباشرة:"
                    : "Select a topic below or type your inquiry directly:"}
                </p>

                {/* Quick Interactive Topic Chips */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {quickPrompts.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => sendMessage(item.query)}
                        className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[11.5px] font-medium text-slate-700 transition-all hover:border-[#233DFF]/40 hover:bg-[#EAF2FF] hover:text-[#233DFF]"
                      >
                        <Icon className="h-3 w-3 text-[#233DFF]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Conversation Messages */}
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {/* Bot Avatar Icon */}
                  {!isUser && (
                    <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#233DFF] border border-[#233DFF]/20 shadow-2xs">
                      <MessageCircleMore className="h-3.5 w-3.5" />
                    </div>
                  )}

                  <div className={`flex max-w-[84%] flex-col ${isUser ? "items-end" : "items-start"}`}>
                    {/* Message Bubble - Clean Solid Brand Blue for User, Crisp White for Bot */}
                    <div
                      className={`rounded-[18px] px-4 py-2.5 text-[13.5px] leading-[1.6] ${
                        isUser
                          ? "rounded-br-[4px] bg-[#233DFF] text-white shadow-sm font-normal"
                          : "rounded-bl-[4px] border border-slate-200/90 bg-white text-slate-800 shadow-2xs"
                      }`}
                    >
                      {isUser ? msg.content : renderFormattedText(msg.content)}
                    </div>

                    {/* Action Links / Buttons */}
                    {!isUser && msg.links && msg.links.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {msg.links.map((link) => (
                          <Link
                            key={link.href + link.label}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="group/link inline-flex items-center gap-1 rounded-full border border-[#233DFF]/30 bg-white px-3 py-1 text-[11.5px] font-bold text-[#233DFF] shadow-2xs transition-all hover:border-[#233DFF] hover:bg-[#233DFF] hover:text-white"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Timestamp */}
                    {msg.timestamp && (
                      <span className="mt-1 px-1 text-[10px] text-slate-400">
                        {msg.timestamp}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-end gap-2">
                <div className="mb-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#233DFF] border border-[#233DFF]/20 shadow-2xs">
                  <MessageCircleMore className="h-3.5 w-3.5" />
                </div>
                <div className="flex items-center gap-1.5 rounded-[18px] rounded-bl-[4px] border border-slate-200 bg-white px-3.5 py-2.5 shadow-2xs">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#233DFF] [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#233DFF] [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#233DFF]" />
                  <span className="ml-1 text-[11px] font-medium text-slate-400">
                    {lang === "ar" ? "جاري التفكير..." : "Thinking..."}
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Follow-Up Suggestions (Scrollbar 100% hidden across all browsers) */}
          {!isFreshChat && suggestions.length > 0 && !loading && (
            <div
              className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-3.5 py-2"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {suggestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="shrink-0 cursor-pointer rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11.5px] font-medium text-slate-700 transition-colors hover:border-[#233DFF]/40 hover:bg-[#EAF2FF] hover:text-[#233DFF]"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Composer */}
          <div className="border-t border-slate-200 bg-white p-3">
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 rounded-full border border-slate-300 bg-slate-50 px-3 py-1 transition-all focus-within:border-[#233DFF] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#233DFF]/15"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  lang === "ar"
                    ? "اكتب استفسارك هنا..."
                    : "Ask VisualSoft AI anything..."
                }
                disabled={loading}
                className="flex-1 bg-transparent py-1.5 text-[13px] text-slate-900 placeholder:text-slate-400 outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={lang === "ar" ? "إرسال" : "Send message"}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#233DFF] text-white shadow-sm transition-all hover:bg-[#1A2EDB] active:scale-95 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Round Floating AI Chatbot Widget with Chat Icon (Stacked cleanly directly above WhatsApp in both LTR & RTL) */}
      <div
        dir="ltr"
        className="group/launcher fixed z-40 pointer-events-auto h-[52px] w-[52px] max-md:h-[48px] max-md:w-[48px]"
        style={{
          right: "max(20px, env(safe-area-inset-right))",
          bottom: "calc(max(20px, env(safe-area-inset-bottom)) + 64px)",
        }}
      >
        {/* Hover Tooltip Pill - Absolute to the left of the button, takes 0 layout space and cannot displace the button in RTL */}
        {!open && (
          <span
            dir={lang === "ar" ? "rtl" : "ltr"}
            className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3 hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-white/95 px-3 py-1 text-xs font-bold text-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.1)] backdrop-blur-md opacity-0 translate-x-2 transition-all duration-200 group-hover/launcher:opacity-100 group-hover/launcher:translate-x-0"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{lang === "ar" ? "تحدث مع المساعد الذكي" : "Chat with VisualSoft AI"}</span>
          </span>
        )}

        {/* Round Widget with Chat Icon */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close AI Chat" : "Open VisualSoft AI Chat"}
          title={lang === "ar" ? "مساعد VisualSoft الذكي" : "Chat with VisualSoft AI"}
          className="group relative flex h-full w-full cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#233DFF] text-white shadow-[0_10px_28px_rgba(35,61,255,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#1A2EDB] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#233DFF]"
          style={{ backgroundColor: "#233DFF" }}
        >
          {open ? (
            <X className="h-6 w-6 transition-transform duration-150" />
          ) : (
            <>
              {/* Crisp Chat Icon */}
              <MessageCircleMore className="h-6 w-6 text-white transition-transform duration-200 group-hover:scale-110" />

              {/* Online Pulse Indicator */}
              <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-emerald-400" />
              </span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
