import { GitHubIcon } from "@/shared/components/icon";
import { cn } from "@/shared/lib/cn";
import { ChevronUpIcon, HomeIcon, RssIcon } from "lucide-react";
import Link from "next/link";
import * as React from "react";

export type AppFooterProps = React.HTMLAttributes<HTMLElement>;

export function AppFooter({ className, ...props }: AppFooterProps) {
  return (
    <footer className={cn("bg-primary p-8 text-white", className)} {...props}>
      <div className="relative isolate z-50 flex flex-col items-center gap-8">
        <ul className="flex gap-4">
          <li>
            <Link href="https://kem198.net" aria-label="Home">
              <HomeIcon className="h-6 w-6" />
            </Link>
          </li>
          <li>
            <Link
              href="https://github.com/kem198/kems-clew-next"
              aria-label="GitHub"
            >
              <GitHubIcon className="h-6 w-6" />
            </Link>
          </li>
          <li>
            <Link href="/rss" aria-label="rss">
              <RssIcon className="h-6 w-6" />
            </Link>
          </li>
        </ul>

        <p className="text-sm">&copy; 2022 KeM198</p>

        <Link href="#top" aria-label="Back to top" className="self-end">
          <ChevronUpIcon className="h-6 w-6" />
        </Link>
      </div>
    </footer>
  );
}
