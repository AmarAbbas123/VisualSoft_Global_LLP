"use client";

import { useEffect } from "react";

export default function VideoAutoplayFix() {
  useEffect(() => {
    const playVideos = () => {
      const videos = document.querySelectorAll<HTMLVideoElement>("main video:not([data-bg-inactive='true'])");
      videos.forEach((v) => {
        v.muted = true;
        v.play().catch(() => {});
      });
    };

    playVideos();
    const timeout = setTimeout(playVideos, 300);
    return () => clearTimeout(timeout);
  }, []);

  return null;
}

