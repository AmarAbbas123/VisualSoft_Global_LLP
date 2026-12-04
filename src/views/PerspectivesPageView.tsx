import React from "react";
import AllPerspectivesSection from "@/components/AllPerspectivesSection";
import type { PerspectiveItem } from "@/lib/wordpress";

export interface PerspectivesPageViewProps {
  contentHtml: string;
  wpPosts?: PerspectiveItem[];
}

/**
 * PerspectivesPageView
 * Clean, named page view for /perspectives.
 * Houses the editorial hero, interactive topic filtering, and article grid.
 */
export function PerspectivesPageView({
  contentHtml,
  wpPosts = [],
}: PerspectivesPageViewProps) {
  const allIdx = contentHtml.indexOf('<section aria-labelledby="all-perspectives-heading"');
  const afterAllStart = contentHtml.indexOf("</section>", allIdx) + 10;

  let beforeHtml = contentHtml.slice(0, allIdx);
  let afterHtml = contentHtml.slice(afterAllStart);

  if (beforeHtml.startsWith('<div class="min-h-screen bg-white text-[#0B1120]">')) {
    beforeHtml = beforeHtml.slice('<div class="min-h-screen bg-white text-[#0B1120]">'.length);
  }
  if (afterHtml.endsWith("</div>")) {
    afterHtml = afterHtml.slice(0, -6);
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="site-main flex-grow w-full"
    >
      <div className="min-h-screen bg-white text-[#0B1120]">
        <div dangerouslySetInnerHTML={{ __html: beforeHtml }} />
        <AllPerspectivesSection wpPosts={wpPosts} />
        <div dangerouslySetInnerHTML={{ __html: afterHtml }} />
      </div>
    </main>
  );
}

