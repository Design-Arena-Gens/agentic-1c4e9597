import Image from "next/image";

import { AppShell } from "@/components/app-shell";
import { SuggestionsPanel } from "@/components/suggestions-panel";
import { suggestedUsers } from "@/data/mock-data";

const reels = [
  {
    id: "reel-1",
    cover:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=500&q=80",
    duration: "0:42",
    title: "Mist over the cliffs",
  },
  {
    id: "reel-2",
    cover:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=500&q=80",
    duration: "1:11",
    title: "Studio behind the scenes",
  },
  {
    id: "reel-3",
    cover:
      "https://images.unsplash.com/photo-1526481280695-3c46917d5f86?auto=format&fit=crop&w=500&q=80",
    duration: "0:56",
    title: "Late night edits",
  },
];

export default function ReelsPage() {
  return (
    <AppShell rightSlot={<SuggestionsPanel suggestions={suggestedUsers} />}>
      <section className="space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Reels</h1>
            <p className="text-sm text-zinc-500">
              Vertical stories for a full-screen moment.
            </p>
          </div>
          <button className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200">
            Upload reel
          </button>
        </header>
        <div className="grid gap-4 md:grid-cols-3">
          {reels.map((reel) => (
            <article
              key={reel.id}
              className="group relative h-[520px] overflow-hidden rounded-3xl border border-zinc-200 bg-black shadow-sm transition hover:-translate-y-1 hover:shadow-2xl dark:border-zinc-800"
            >
              <Image
                src={reel.cover}
                alt={reel.title}
                fill
                className="object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 flex flex-col justify-between p-5 text-white">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="rounded-full bg-white/10 px-3 py-1 uppercase tracking-wide">
                    Featured
                  </span>
                  <span>{reel.duration}</span>
                </div>
                <p className="text-lg font-semibold">{reel.title}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
