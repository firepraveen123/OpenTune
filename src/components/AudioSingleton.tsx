"use client";

import { useEffect } from "react";

/**
 * Ensures only one <audio> element plays at a time across all routes and views.
 * When any <audio> element starts playing, all other playing <audio> elements are paused.
 */
export default function AudioSingleton() {
  useEffect(() => {
    const handlePlay = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLAudioElement)) return;

      const audios = document.querySelectorAll("audio");
      audios.forEach((audio) => {
        if (audio !== target && !audio.paused) {
          audio.pause();
        }
      });
    };

    // Capture phase is required because media 'play' events do not bubble.
    document.addEventListener("play", handlePlay, true);
    return () => {
      document.removeEventListener("play", handlePlay, true);
    };
  }, []);

  return null;
}

