"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  className?: string;
  aspectClassName?: string;
  overlayOpacity?: boolean;
}

export default function VideoPlayer({
  src,
  poster,
  title = "Play video",
  className = "",
  aspectClassName = "aspect-video",
  overlayOpacity = false,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = async () => {
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      // Native controls remain visible if browser blocks programmatic playback
      setHasStarted(true);
      setIsPlaying(false);
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl shadow-lg bg-slate-900 ${aspectClassName} ${className}`}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        poster={poster}
        controls={hasStarted}
        playsInline
        preload="metadata"
        onPlay={() => {
          setHasStarted(true);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label={title}
            className={`pointer-events-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#00418d] shadow-xl flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 ring-4 ring-white/80 ${
              overlayOpacity ? "bg-[#00418d]/95" : ""
            }`}
          >
            <Play className="w-7 h-7 sm:w-9 sm:h-9 text-white fill-white ml-1" />
          </button>
        </div>
      )}
    </div>
  );
}
