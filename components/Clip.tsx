"use client";

import { useEffect, useRef, useState } from "react";

type ClipProps = { name: string; label: string; width: number; height: number };

// Short silent loop of a project. Plays only while it is on screen.
export default function Clip({ name, label, width, height }: ClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByUser = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // people who ask for less motion get the still image until they press play
    pausedByUser.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
      else if (!pausedByUser.current) video.play().catch(() => {});
    }, { threshold: 0.4 });

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  }

  return (
    <div className="clip">
      <video
        ref={videoRef}
        src={`/clips/${name}.mp4`}
        poster={`/clips/${name}.webp`}
        width={width}
        height={height}
        aria-label={label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <div className="clip-bar">
        <p>{label}</p>
        <button type="button" onClick={toggle}>
          {isPlaying ? "Pause" : "Play"}<span className="sr-only"> clip: {label}</span>
        </button>
      </div>
    </div>
  );
}
