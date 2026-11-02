import React from "react";
import HomeClientInteractivity from "@/components/HomeClientInteractivity";

export interface HomePageViewProps {
  contentHtml: string;
}

/**
 * HomePageView
 * Clean, named page view for the Homepage (/).
 */
export function HomePageView({ contentHtml }: HomePageViewProps) {
  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="site-main flex-grow w-full bg-white"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />
      <HomeClientInteractivity />
    </>
  );
}

