import Image from "next/image";
import Link from "next/link";

import type { SuggestedUser } from "@/data/mock-data";

type SuggestionsPanelProps = {
  suggestions: SuggestedUser[];
};

const currentUser = {
  username: "you",
  name: "Your Studio",
  avatar:
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=facearea&w=200&h=200&q=80",
};

export const SuggestionsPanel = ({ suggestions }: SuggestionsPanelProps) => {
  return (
    <aside className="top-4 hidden w-80 flex-col gap-6 xl:flex">
      <section className="flex items-center justify-between rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-black/50">
        <div className="flex items-center gap-3">
          <Image
            src={currentUser.avatar}
            alt={currentUser.name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-semibold">{currentUser.username}</p>
            <p className="text-sm text-zinc-500">{currentUser.name}</p>
          </div>
        </div>
        <button className="text-sm font-semibold text-sky-500 hover:text-sky-600">
          Switch
        </button>
      </section>

      <section className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-black/50">
        <div className="flex items-center justify-between text-sm font-semibold">
          <p className="text-zinc-600 dark:text-zinc-300">Suggested for you</p>
          <button className="text-xs font-semibold uppercase tracking-wide text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200">
            See all
          </button>
        </div>
        <ul className="mt-4 space-y-4">
          {suggestions.map((suggestion) => (
            <li key={suggestion.username} className="flex items-center gap-3">
              <Image
                src={suggestion.avatar}
                alt={suggestion.name}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div className="flex-1 text-sm">
                <Link
                  href={`/profile/${suggestion.username}`}
                  className="font-semibold hover:underline"
                >
                  {suggestion.username}
                </Link>
                <p className="text-xs text-zinc-500">{suggestion.reason}</p>
              </div>
              <button className="text-sm font-semibold text-sky-500 hover:text-sky-600">
                Follow
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="text-xs leading-5 text-zinc-400">
        <p>
          About &middot; Help &middot; Press &middot; API &middot; Jobs &middot;
          Privacy
        </p>
        <p>© {new Date().getFullYear()} Lumina Network</p>
      </section>
    </aside>
  );
};
