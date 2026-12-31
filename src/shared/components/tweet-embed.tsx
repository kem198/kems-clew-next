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

function loadWidgets(): Promise<TwitterWidgets> {
  if (window.twttr) {
    return Promise.resolve(window.twttr.widgets);
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${WIDGETS_SRC}"]`,
    );
    const script = existing ?? document.createElement("script");

    script.addEventListener("load", () => {
      if (window.twttr) {
        resolve(window.twttr.widgets);
      } else {
        reject(new Error("Twitter widgets failed to load"));
      }
    });
    script.addEventListener("error", () => {
      reject(new Error("Twitter widgets failed to load"));
    });

    if (!existing) {
      script.src = WIDGETS_SRC;
      script.async = true;
      document.body.appendChild(script);
    }
  });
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
      .then((widgets) => {
        if (!cancelled) {
          container.replaceChildren();
          return widgets.createTweet(id, container);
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
    <div ref={containerRef} className={cn("not-prose", className)}>
      <blockquote className="twitter-tweet">
        <a href={`https://twitter.com/i/status/${id}`}>投稿を開く</a>
      </blockquote>
    </div>
  );
}
