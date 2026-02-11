"use client";

import { useEffect, useState } from "react";

export function GlobalMusicPlayer() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const onPlayMusic = () => setEnabled(true);
    window.addEventListener("valentine-play-music", onPlayMusic);
    return () => window.removeEventListener("valentine-play-music", onPlayMusic);
  }, []);

  if (!enabled) return null;

  return (
    <iframe
      title="Valentine song player"
      src="https://www.youtube.com/embed/LEYV2SIJMco?autoplay=1&loop=1&playlist=LEYV2SIJMco&controls=0&modestbranding=1&rel=0"
      allow="autoplay; encrypted-media"
      className="pointer-events-none fixed -left-[9999px] top-0 h-1 w-1 opacity-0"
    />
  );
}
