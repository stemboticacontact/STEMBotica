"use client";

import { useEffect, useRef, useState } from "react";

type VideoSource = { src: string; quality: string };
const rates = [0.5, 0.75, 1, 1.25, 1.5, 2];

export function LessonVideo({
  sources,
  poster,
  position,
  onPosition,
  autoplay,
  onEnd,
}: {
  sources: VideoSource[];
  poster: string;
  position: number;
  onPosition: (value: number) => void;
  autoplay: boolean;
  onEnd: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const resume = useRef(position);
  const [quality, setQuality] = useState(0);
  const [rate, setRate] = useState(1);
  const [caption, setCaption] = useState("");
  useEffect(() => {
    const url = URL.createObjectURL(
      new Blob(["WEBVTT\n\n00:00:00.000 --> 00:00:03.000\n[Silent course overview clip]\n"], {
        type: "text/vtt",
      }),
    );
    setCaption(url);
    return () => URL.revokeObjectURL(url);
  }, []);
  function skip(seconds: number) {
    const media = video.current;
    if (media && Number.isFinite(media.duration)) {
      media.currentTime = Math.max(0, Math.min(media.duration, media.currentTime + seconds));
      onPosition(media.currentTime);
    }
  }
  return (
    <div>
      <video
        className="aspect-video w-full rounded-xl bg-[#092b24]"
        aria-label="Lesson video preview"
        ref={video}
        src={sources[quality].src}
        poster={poster}
        controls
        playsInline
        autoPlay={autoplay}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const media = e.currentTarget;
          if (resume.current > 0 && resume.current < media.duration) media.currentTime = resume.current;
          media.playbackRate = rate;
        }}
        onTimeUpdate={(e) => onPosition(e.currentTarget.currentTime)}
        onSeeked={(e) => onPosition(e.currentTarget.currentTime)}
        onPause={(e) => onPosition(e.currentTarget.currentTime)}
        onEnded={() => {
          onPosition(0);
          onEnd();
        }}
      >
        {caption && <track kind="captions" srcLang="en" label="English" src={caption} />}
      </video>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-medium">
        <button
          className="min-h-11 rounded-lg bg-brand-primary-light px-3"
          type="button"
          onClick={() => skip(-10)}
          aria-label="Back 10 seconds"
        >
          −10s
        </button>
        <button
          className="min-h-11 rounded-lg bg-brand-primary-light px-3"
          type="button"
          onClick={() => skip(10)}
          aria-label="Forward 10 seconds"
        >
          +10s
        </button>
        <label className="inline-flex items-center gap-2">
          Speed
          <select
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-2"
            value={rate}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (video.current) video.current.playbackRate = next;
              setRate(next);
            }}
          >
            {rates.map((value) => (
              <option key={value} value={value}>
                {value}×
              </option>
            ))}
          </select>
        </label>
        {sources.length > 1 && (
          <label className="inline-flex items-center gap-2">
            Quality
            <select
              className="min-h-11 rounded-lg border border-slate-300 bg-white px-2"
              value={quality}
              onChange={(e) => {
                resume.current = video.current?.currentTime ?? 0;
                setQuality(Number(e.target.value));
              }}
            >
              {sources.map((source, index) => (
                <option key={source.quality} value={index}>
                  {source.quality}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </div>
  );
}
