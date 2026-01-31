import Image from "next/image";

import type { Story } from "@/data/mock-data";
import { cn } from "@/lib/utils";

type StoryStripProps = {
  stories: Story[];
};

export const StoryStrip = ({ stories }: StoryStripProps) => {
  return (
    <section className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-black/50">
      <h2 className="sr-only">Stories</h2>
      <div className="flex items-center gap-5 overflow-x-auto pb-2">
        {stories.map((story) => (
          <button
            key={story.id}
            className="group flex w-20 flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:focus-visible:ring-zinc-100"
          >
            <span
              className={cn(
                "relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-transparent bg-gradient-to-br from-[#ff6a00] via-[#ee0979] to-[#ffd200] p-[2px] transition group-hover:scale-105",
                !story.isLive &&
                  "from-zinc-200 via-zinc-300 to-zinc-200 dark:from-zinc-800 dark:via-zinc-700 dark:to-zinc-800",
              )}
            >
              <span className="absolute inset-0 rounded-full bg-white dark:bg-black" />
              <span className="relative overflow-hidden rounded-full">
                <Image
                  src={story.avatar}
                  alt={story.name}
                  width={64}
                  height={64}
                  className="h-14 w-14 rounded-full object-cover"
                />
              </span>
            </span>
            <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
              {story.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
