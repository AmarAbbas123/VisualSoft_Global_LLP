import React from "react";
import IndustryClientInteractivity from "@/components/IndustryClientInteractivity";

export interface IndustryDetailPageViewProps {
  slug: string;
  contentHtml: string;
}

/**
 * IndustryDetailPageView
 * Clean, named page view for /industries/[slug] routes.
 */
export function IndustryDetailPageView({
  slug,
  contentHtml,
}: IndustryDetailPageViewProps) {
  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="site-main flex-grow w-full bg-white"
        data-industry-slug={slug}
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
      <IndustryClientInteractivity />
    </>
  );
}

