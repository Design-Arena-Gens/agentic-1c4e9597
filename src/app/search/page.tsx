import { Search } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { SuggestionsPanel } from "@/components/suggestions-panel";
import { suggestedUsers } from "@/data/mock-data";

export default function SearchPage() {
  return (
    <AppShell rightSlot={<SuggestionsPanel suggestions={suggestedUsers} />}>
      <section className="flex h-[680px] flex-col items-center justify-center rounded-3xl border border-zinc-200 bg-white text-center shadow-sm dark:border-zinc-800 dark:bg-black/50">
        <div className="flex flex-col items-center gap-4 px-6">
          <span className="rounded-full bg-zinc-100 p-4 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
            <Search className="h-8 w-8" />
          </span>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold">Search anything</h1>
            <p className="text-sm text-zinc-500">
              Discover creators, locations, hashtags, and audio on Lumina.
            </p>
          </div>
          <div className="w-full max-w-md rounded-full border border-zinc-200 bg-zinc-50 px-5 py-3 text-left text-sm text-zinc-500 shadow-inner transition focus-within:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            Start typing to see smart results…
          </div>
        </div>
      </section>
    </AppShell>
  );
}
