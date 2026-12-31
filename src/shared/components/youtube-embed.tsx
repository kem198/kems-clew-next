import { cn } from "@/shared/lib/cn";
import { YouTubeEmbed as NextYouTubeEmbed } from "@next/third-parties/google";

type YouTubeEmbedProps = {
  videoid: string;
  className?: string;
};

/**
 * YouTube の動画を埋め込む
 *
 * MDX での使用例:
 *
 * <YouTubeEmbed videoid="hEJSDmrLGZo" />
 */
export function YouTubeEmbed({ videoid, className }: YouTubeEmbedProps) {
  return (
    <div className={cn("not-prose", className)}>
      <NextYouTubeEmbed videoid={videoid} />
    </div>
  );
}
