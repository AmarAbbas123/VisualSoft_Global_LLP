"use client";

import React, { useState, useEffect, useCallback, useMemo, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import perspectivesData from "@/content/perspectives-list.json";
import { Button } from "@/components/ui/Button";
import type { PerspectiveItem } from "@/lib/wordpress";

const TOPICS = [
  "All",
  "Strategy & Transformation",
  "Customer Experience & Product",
  "AI, Data & Automation",
  "Digital Platforms & Operations",
  "Cybersecurity & Responsible Technology",
] as const;

type TopicType = (typeof TOPICS)[number];

const TOPIC_LABELS: Record<string, string> = {
  All: "All",
  "Strategy & Transformation": "Strategy",
  "Customer Experience & Product": "Experience & Product",
  "AI, Data & Automation": "AI & Automation",
  "Digital Platforms & Operations": "Digital Operations",
  "Cybersecurity & Responsible Technology": "Cybersecurity & Trust",
};

const PARAM_TO_TOPIC: Record<string, TopicType> = {
  strategy: "Strategy & Transformation",
  experience: "Customer Experience & Product",
  ai: "AI, Data & Automation",
  platforms: "Digital Platforms & Operations",
  security: "Cybersecurity & Responsible Technology",
};

const TOPIC_TO_PARAM: Record<string, string> = {
  "Strategy & Transformation": "strategy",
  "Customer Experience & Product": "experience",
  "AI, Data & Automation": "ai",
  "Digital Platforms & Operations": "platforms",
  "Cybersecurity & Responsible Technology": "security",
};

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233DFF] focus-visible:ring-offset-4";

const getTabId = (topic: string) =>
  `perspective-tab-${topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

function TopicUrlSync({
  onTopicParamChange,
}: {
  onTopicParamChange: (param: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const topicParam = searchParams.get("topic");

  useEffect(() => {
    onTopicParamChange(topicParam);
  }, [topicParam, onTopicParamChange]);

  return null;
}

export default function AllPerspectivesSection({
  wpPosts = [],
}: {
  wpPosts?: PerspectiveItem[];
}) {
  const [selectedTopic, setSelectedTopic] = useState<TopicType>("All");
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleTopicParamChange = useCallback((param: string | null) => {
    if (param && PARAM_TO_TOPIC[param.toLowerCase()]) {
      setSelectedTopic(PARAM_TO_TOPIC[param.toLowerCase()]);
    } else {
      setSelectedTopic("All");
    }
    setVisibleCount(6);
  }, []);

  const handleTopicSelect = (topic: string) => {
    const validTopic = (TOPICS.includes(topic as TopicType) ? topic : "All") as TopicType;
    setSelectedTopic(validTopic);
    setVisibleCount(6);

    // Sync URL query without reloading the page
    if (typeof window !== "undefined") {
      const param = TOPIC_TO_PARAM[validTopic];
      const url = new URL(window.location.href);
      if (param) {
        url.searchParams.set("topic", param);
      } else {
        url.searchParams.delete("topic");
      }
      url.hash = "all-perspectives";
      window.history.replaceState(null, "", url.toString());
    }
  };

  // Smooth scroll to #all-perspectives if present in hash on mount
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash === "#all-perspectives") {
      const el = document.getElementById("all-perspectives");
      if (el) {
        const header = document.getElementById("global-header");
        const headerHeight = header ? header.getBoundingClientRect().height : 80;
        const targetTop = el.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
      }
    }
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentTopic: string) => {
    const keyActionMap: Record<string, "next" | "previous" | "first" | "last"> = {
      ArrowRight: "next",
      ArrowLeft: "previous",
      Home: "first",
      End: "last",
    };
    const action = keyActionMap[e.key];
    if (!action) return;
    e.preventDefault();

    const currentIndex = TOPICS.indexOf(currentTopic as TopicType);
    let nextIndex = 0;
    if (action === "first") nextIndex = 0;
    else if (action === "last") nextIndex = TOPICS.length - 1;
    else if (action === "next") nextIndex = (currentIndex + 1) % TOPICS.length;
    else if (action === "previous") nextIndex = (currentIndex - 1 + TOPICS.length) % TOPICS.length;

    const nextTopic = TOPICS[nextIndex];
    handleTopicSelect(nextTopic);
    const targetBtn = document.getElementById(getTabId(nextTopic));
    targetBtn?.focus();
  };

  const filteredList = useMemo(() => {
    const rawBase: PerspectiveItem[] =
      selectedTopic === "All"
        ? (perspectivesData.allInterleaved as PerspectiveItem[])
        : (perspectivesData.perspectives as PerspectiveItem[]).filter(
            (item) => item.topic === selectedTopic
          );

    const wpMatching =
      selectedTopic === "All"
        ? wpPosts
        : wpPosts.filter((item) => item.topic === selectedTopic);

    const wpIds = new Set(wpMatching.map((item) => item.id));
    const baseList = [...wpMatching, ...rawBase.filter((item) => !wpIds.has(item.id))];

    const f = searchTerm.trim().toLowerCase();
    if (!f) return baseList;

    return baseList.filter((item) =>
      `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(f)
    );
  }, [selectedTopic, searchTerm, wpPosts]);

  return (
    <section
      id="all-perspectives"
      aria-labelledby="all-perspectives-heading"
      className="scroll-mt-24 border-t border-[#233DFF]/10 bg-[linear-gradient(180deg,#F8FAFF_0%,#FFFFFF_16%)] px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pt-16"
    >
      <Suspense fallback={null}>
        <TopicUrlSync onTopicParamChange={handleTopicParamChange} />
      </Suspense>

      <div className="mx-auto max-w-[1280px]">
        <h2
          id="all-perspectives-heading"
          className="text-[32px] font-bold leading-[1.1] tracking-[-0.04em] text-[#0B1120] sm:text-[40px] lg:text-[44px]"
        >
          All Perspectives
        </h2>
        <p className="mt-4 max-w-[650px] text-base leading-7 text-slate-600">
          Explore practical viewpoints by the business and technology decisions they help clarify.
        </p>

        {/* Search Input */}
        <div className="mt-7 max-w-xl">
          <label htmlFor="perspective-search" className="block text-sm font-medium text-slate-700">
            Search perspectives
          </label>
          <input
            id="perspective-search"
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setVisibleCount(6);
            }}
            placeholder="Search a topic, industry or business question"
            className={`mt-2 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-[#0B1120] placeholder:text-slate-500 ${FOCUS_RING}`}
          />
        </div>

        {/* Mobile Dropdown */}
        <div className="mt-5 md:hidden">
          <div className="min-w-0 md:hidden">
            <label htmlFor="perspective-topic" className="mb-2 block text-sm font-medium text-slate-700">
              Topic
            </label>
            <div className="relative">
              <select
                id="perspective-topic"
                aria-controls="perspective-panel"
                value={selectedTopic}
                onChange={(e) => handleTopicSelect(e.target.value)}
                className="block min-h-12 w-full min-w-0 appearance-none rounded-xl border border-slate-300 bg-white py-3 pl-4 pr-12 text-base font-medium leading-6 text-[#0B1120] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233DFF]"
              >
                {TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic === "All" ? "All topics" : TOPIC_LABELS[topic]}
                  </option>
                ))}
              </select>
              <svg
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#233DFF]"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* Desktop Tabs */}
        <div
          role="tablist"
          aria-label="Perspective topics"
          className="mt-9 hidden gap-1.5 rounded-xl bg-slate-100/70 p-1.5 text-base font-medium text-slate-700 md:grid md:grid-cols-3 lg:grid-cols-6"
        >
          {TOPICS.map((topic) => {
            const isSelected = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                id={getTabId(topic)}
                aria-controls="perspective-panel"
                aria-selected={isSelected}
                aria-label={topic}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleTopicSelect(topic)}
                onKeyDown={(e) => handleKeyDown(e, topic)}
                className={`min-h-11 rounded-lg px-3 py-2.5 text-center transition-[background-color,color,box-shadow] ${FOCUS_RING} ${
                  isSelected
                    ? "bg-white text-[#233DFF] ring-1 ring-[#233DFF]/15 shadow-sm"
                    : "text-slate-700 hover:bg-white/70 hover:text-[#233DFF]"
                }`}
              >
                <span>{TOPIC_LABELS[topic]}</span>
              </button>
            );
          })}
        </div>

        {/* Status Counter */}
        <p role="status" aria-live="polite" className="mt-6 text-sm text-slate-600">
          {filteredList.length} {filteredList.length === 1 ? "perspective" : "perspectives"}
          {searchTerm.trim() ? ` matching "${searchTerm.trim()}"` : ""}
        </p>

        {/* Perspectives Panel / Cards Grid */}
        <div
          id="perspective-panel"
          role="tabpanel"
          aria-labelledby={getTabId(selectedTopic)}
          className="mt-10 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3"
        >
          {filteredList.length === 0 ? (
            <p className="col-span-full rounded-xl bg-slate-50 p-6 text-slate-600">
              No perspectives match this search. Try another term or select All topics.
            </p>
          ) : null}

          {filteredList.map((item, index) => (
            <article key={item.id} hidden={index >= visibleCount}>
              <Link
                href={item.href}
                className={`group block rounded-xl ${FOCUS_RING}`}
              >
                <div className="relative aspect-[1.9/1] overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.13em] text-[#233DFF]">
                  Perspective
                </p>
                <h3 className="mt-2 text-[21px] font-bold leading-[1.22] tracking-[-0.025em] text-[#0B1120] transition-colors group-hover:text-[#233DFF] sm:text-[23px]">
                  {item.title}
                </h3>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                  <span>{item.date}</span>
                  <span className="h-4 w-px bg-slate-300" aria-hidden="true" />
                  <span>{item.time}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < filteredList.length ? (
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setVisibleCount((c) => c + 3)}
            className="mx-auto mt-12 block"
          >
            Load More
          </Button>
        ) : null}
      </div>
    </section>
  );
}

