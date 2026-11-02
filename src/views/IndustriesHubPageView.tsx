import React from "react";
import IndustryClientInteractivity from "@/components/IndustryClientInteractivity";

export interface IndustriesHubPageViewProps {
  contentHtml: string;
}

/**
 * IndustriesHubPageView
 * Clean, named page view for /industries hub directory.
 */
export function IndustriesHubPageView({ contentHtml }: IndustriesHubPageViewProps) {
  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="site-main flex-grow w-full bg-white"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
      <IndustryClientInteractivity />
    </>
  );
}

