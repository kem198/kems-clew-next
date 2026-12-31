"use client";

import { cn } from "@/shared/lib/cn";
import { useEffect, useRef } from "react";

type TweetEmbedProps = {
  id: string;
  className?: string;
};

type TwitterWidgets = {
  createTweet: (
    id: string,
    element: HTMLElement,
  ) => Promise<HTMLElement | undefined>;
};

declare global {
  interface Window {
    twttr?: { widgets: TwitterWidgets };
  }
}

const WIDGETS_SRC = "https://platform.twitter.com/widgets.js";

let widgetsPromise: Promise<TwitterWidgets> | null = null;

function loadWidgets(): Promise<TwitterWidgets> {
  if (window.twttr) {
    return Promise.resolve(window.twttr.widgets);
  }

  widgetsPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.addEventListener("load", () => {
      if (window.twttr) {
        resolve(window.twttr.widgets);
      } else {
        widgetsPromise = null;
        reject(new Error("Twitter widgets failed to load"));
      }
    });
    script.addEventListener("error", () => {
      widgetsPromise = null;
      reject(new Error("Twitter widgets failed to load"));
    });

    script.src = WIDGETS_SRC;
    script.async = true;
    document.body.appendChild(script);
  });

  return widgetsPromise;
}

/**
 * X (Twitter) の投稿を埋め込む
 *
 * MDX での使用例:
 *
 * <TweetEmbed id="2007226366123749463" />
 */
export function TweetEmbed({ id, className }: TweetEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    const container = containerRef.current;

    if (!container) {
      return;
    }

    loadWidgets()
      .then(async (widgets) => {
        if (cancelled) {
          return;
        }

        const embedContainer = document.createElement("div");
        container.appendChild(embedContainer);

        const embedded = await widgets.createTweet(id, embedContainer);

        if (embedded && !cancelled) {
          container.querySelector(".tweet-fallback")?.remove();
        } else {
          embedContainer.remove();
        }
      })
      .catch(() => {
        // 読み込みに失敗したら、フォールバックのリンクを残す
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div key={id} ref={containerRef} className={cn("not-prose", className)}>
      <blockquote className="tweet-fallback">
        <a
          href={`https://twitter.com/i/status/${id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          投稿を開く
        </a>
      </blockquote>
    </div>
  );
}
