import Image from "next/image";

import { AppShell } from "@/components/app-shell";
import { SuggestionsPanel } from "@/components/suggestions-panel";
import { suggestedUsers } from "@/data/mock-data";

const exploreItems = [
  {
    id: "explore-1",
    image:
      "https://images.unsplash.com/photo-1526481280695-3c46917d5f86?auto=format&fit=crop&w=800&q=80",
    likes: 12842,
    comments: 187,
    label: "Featured",
  },
  {
    id: "explore-2",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    likes: 8420,
    comments: 94,
  },
  {
    id: "explore-3",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    likes: 21502,
    comments: 341,
    label: "Top",
  },
  {
    id: "explore-4",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    likes: 6734,
    comments: 82,
  },
  {
    id: "explore-5",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80",
    likes: 14220,
    comments: 199,
  },
  {
    id: "explore-6",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80",
    likes: 9110,
    comments: 155,
  },
  {
    id: "explore-7",
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
    likes: 19323,
    comments: 276,
  },
  {
    id: "explore-8",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    likes: 17032,
    comments: 312,
  },
  {
    id: "explore-9",
    image:
      "https://images.unsplash.com/photo-1526481280695-3c46917d5f86?auto=format&fit=crop&w=800&q=80",
    likes: 12765,
    comments: 201,
  },
  {
    id: "explore-10",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80",
    likes: 9044,
    comments: 121,
  },
  {
    id: "explore-11",
    image:
      "https://images.unsplash.com/photo-1487014679447-9f8336841d58?auto=format&fit=crop&w=800&q=80",
    likes: 13564,
    comments: 233,
  },
  {
    id: "explore-12",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    likes: 11203,
    comments: 174,
  },
];

export default function ExplorePage() {
  return (
    <AppShell rightSlot={<SuggestionsPanel suggestions={suggestedUsers} />}>
      <section className="space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Explore</h1>
            <p className="text-sm text-zinc-500">
              Curated reels, photography, and stories tailored for you
            </p>
          </div>
          <div className="hidden gap-2 rounded-full border border-zinc-200 bg-white p-1 text-sm dark:border-zinc-800 dark:bg-black/60 md:grid grid-cols-3">
            <button className="rounded-full bg-zinc-900 px-4 py-1 text-white dark:bg-zinc-100 dark:text-black">
              For you
            </button>
            <button className="rounded-full px-4 py-1 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              Reels
            </button>
            <button className="rounded-full px-4 py-1 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              Creators
            </button>
          </div>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {exploreItems.map((item, index) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-black/50"
            >
              <div className="relative aspect-square">
                <Image
                  src={item.image}
                  alt="Explore post"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 380px"
                  className="object-cover transition duration-500 group-hover:scale-105"
                  priority={index < 4}
                />
              </div>
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/65 via-black/20 to-transparent p-4 opacity-0 transition group-hover:opacity-100">
                <div className="flex justify-between text-xs font-semibold uppercase text-white/80">
                  <span>{item.label ?? "Trending"}</span>
                  <span>{index % 2 === 0 ? "Photo" : "Story"}</span>
                </div>
                <div className="flex items-center gap-4 text-white">
                  <p className="text-sm font-semibold">
                    {item.likes.toLocaleString()} likes
                  </p>
                  <p className="text-sm font-semibold">
                    {item.comments.toLocaleString()} comments
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
