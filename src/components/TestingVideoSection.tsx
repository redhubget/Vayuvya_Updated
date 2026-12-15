"use client";

import { useEffect, useRef, useState } from "react";
import type { TestingVideo } from "@/data/products";

interface YTPlayer {
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  mute: () => void;
  getCurrentTime: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId?: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayer;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
    __ytApiReadyCallbacks?: Array<() => void>;
  }
}

function onYouTubeApiReady(cb: () => void) {
  if (window.YT?.Player) {
    cb();
    return;
  }

  window.__ytApiReadyCallbacks = window.__ytApiReadyCallbacks || [];
  window.__ytApiReadyCallbacks.push(cb);

  const prevReady = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => {
    prevReady?.();
    const queue = window.__ytApiReadyCallbacks || [];
    window.__ytApiReadyCallbacks = [];
    queue.forEach((fn) => fn());
  };

  if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.appendChild(script);
  }
}

export function TestingVideoSection({
  video,
  modelCode,
}: {
  video: TestingVideo;
  modelCode: string;
}) {
  const clipStart = video.clipStart ?? 0;
  const clipEnd = video.clipEnd ?? 8;
  const clipDuration = Math.max(clipEnd - clipStart, 1);

  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [embedBlocked, setEmbedBlocked] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);

  useEffect(() => {
    let active = true;
    let pollTimer: number | undefined;
    const host = hostRef.current;

    onYouTubeApiReady(() => {
      if (!active || !host || !window.YT?.Player) return;

      host.innerHTML = "";
      const mountEl = document.createElement("div");
      host.appendChild(mountEl);

      playerRef.current = new window.YT.Player(mountEl, {
        videoId: video.youtubeId,
        host: "https://www.youtube.com",
        playerVars: {
          autoplay: 1,
          mute: 1,
          controls: 0,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          iv_load_policy: 3,
          disablekb: 1,
          fs: 0,
          start: clipStart,
          end: clipEnd,
          enablejsapi: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (!active) return;
            setIsReady(true);
            event.target.mute();
            event.target.seekTo(clipStart, true);
            event.target.playVideo();

            pollTimer = window.setInterval(() => {
              const p = playerRef.current;
              if (!p || typeof p.getCurrentTime !== "function") return;
              const current = p.getCurrentTime();
              if (current >= clipEnd || current < clipStart - 0.5) {
                p.seekTo(clipStart, true);
                p.playVideo();
                setProgress(0);
              } else {
                const ratio = Math.min(Math.max((current - clipStart) / clipDuration, 0), 1);
                setProgress(ratio);
              }
            }, 180);
          },
          onStateChange: (event) => {
            const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
            const endedState = window.YT?.PlayerState?.ENDED ?? 0;
            if (event.data === playingState) {
              setIsReady(true);
            }
            if (event.data === endedState) {
              event.target.seekTo(clipStart, true);
              event.target.playVideo();
              setProgress(0);
            }
          },
          onError: () => {
            if (!active) return;
            setEmbedBlocked(true);
          },
        },
      });

      const createdIframe = host.querySelector("iframe");
      if (createdIframe) {
        createdIframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        createdIframe.setAttribute(
          "allow",
          "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        );
        createdIframe.className = "testing-video-iframe";
        createdIframe.title = video.title;
      }
    });

    return () => {
      active = false;
      if (pollTimer !== undefined) window.clearInterval(pollTimer);
      try {
        playerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors if the iframe already unmounted.
      }
      playerRef.current = null;
      if (host) host.innerHTML = "";
    };
  }, [video.youtubeId, video.title, clipStart, clipEnd, clipDuration]);

  return (
    <section className="band" id="testing-video">
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 20,
          marginBottom: 32,
        }}
      >
        <div>
          <p className="eyebrow">Live Validation · {modelCode}</p>
          <h2 className="band__heading" style={{ marginBottom: 0 }}>
            Testing{" "}
            <span
              style={{
                color: "transparent",
                WebkitTextStroke: "1.4px var(--bone)",
              }}
            >
              Video.
            </span>
          </h2>
        </div>

        <a
          href={video.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline cursor-target"
          data-cursor-label="YouTube"
        >
          Watch full video on YouTube ↗
        </a>
      </div>

      <div className="testing-video-card">
        <div className="testing-video-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
            alt={video.title}
            className="testing-video-thumb"
          />

          {!embedBlocked && (
            <div
              ref={hostRef}
              className={`testing-video-iframe-host${isReady ? " is-ready" : ""}`}
            />
          )}

          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="testing-video-overlay cursor-target"
            data-cursor-label="YouTube"
            aria-label={`${video.title} — Open full video on YouTube`}
          >
            <div className="testing-video-badges">
              <span className="testing-video-pill">
                <span className="testing-video-dot" aria-hidden="true" />
                {embedBlocked ? "YouTube Test Footage" : `${clipDuration}s Preview Loop`}
              </span>
              <span className="testing-video-cta-badge">
                Open Full Video on YouTube ↗
              </span>
            </div>
          </a>

          <div className="testing-video-progress" aria-hidden="true">
            <div
              className="testing-video-progress__bar"
              style={{ transform: `scaleX(${progress})` }}
            />
          </div>
        </div>

        <div className="testing-video-meta">
          <div>
            <h3 className="testing-video-title">{video.title}</h3>
            <p className="testing-video-caption">{video.caption}</p>
          </div>
          <a
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow cursor-target"
            data-cursor-label="YouTube"
          >
            Full video on YouTube ↗
          </a>
        </div>
      </div>
    </section>
  );
}
