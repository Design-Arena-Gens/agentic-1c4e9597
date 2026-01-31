import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { SuggestionsPanel } from "@/components/suggestions-panel";
import {
  getProfileByUsername,
  posts,
  profiles,
  suggestedUsers,
} from "@/data/mock-data";

type ProfilePageProps = {
  params: { username: string };
};

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = params;
  const profile = getProfileByUsername(username);

  if (!profile) {
    notFound();
  }

  const recentPosts = posts.filter(
    (post) => post.author.username === profile.username,
  );

  return (
    <AppShell rightSlot={<SuggestionsPanel suggestions={suggestedUsers} />}>
      <section className="space-y-10">
        <header className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-black/50">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-10">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={164}
              height={164}
              className="h-40 w-40 rounded-full object-cover"
              priority
            />
            <div className="flex-1 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <h1 className="text-2xl font-semibold">{profile.username}</h1>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                  <Check className="h-3 w-3" />
                  Professional
                </span>
                <button className="rounded-full border border-zinc-200 px-4 py-1.5 text-sm font-semibold transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white">
                  Message
                </button>
                <button className="rounded-full border border-zinc-200 px-4 py-1.5 text-sm font-semibold transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-500 dark:hover:text-white">
                  Follow
                </button>
              </div>

              <ul className="flex flex-wrap gap-6 text-sm">
                <li>
                  <span className="font-semibold">
                    {profile.postsCount.toLocaleString()}
                  </span>{" "}
                  posts
                </li>
                <li>
                  <span className="font-semibold">
                    {profile.followers.toLocaleString()}
                  </span>{" "}
                  followers
                </li>
                <li>
                  <span className="font-semibold">
                    {profile.following.toLocaleString()}
                  </span>{" "}
                  following
                </li>
              </ul>

              <div className="space-y-2 text-sm">
                <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                  {profile.name}
                </p>
                <p className="text-zinc-600 dark:text-zinc-300">
                  {profile.bio}
                </p>
                {profile.website && (
                  <Link
                    href={profile.website}
                    className="text-sm font-semibold text-sky-500"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {profile.website.replace("https://", "")}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-6">
          <div className="flex flex-wrap gap-6">
            {profile.highlights.map((highlight) => (
              <div
                key={highlight.id}
                className="flex w-28 flex-col items-center gap-2"
              >
                <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-zinc-200 bg-zinc-100 p-[2px] dark:border-zinc-700">
                  <Image
                    src={highlight.cover}
                    alt={highlight.title}
                    fill
                    className="rounded-full object-cover"
                  />
                </div>
                <span className="text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                  {highlight.title}
                </span>
              </div>
            ))}
          </div>
        </section>

        <nav className="flex gap-3 rounded-full border border-zinc-200 bg-white p-1 text-sm font-semibold shadow-sm dark:border-zinc-800 dark:bg-black/50">
          <button className="rounded-full bg-zinc-900 px-5 py-2 text-white dark:bg-zinc-100 dark:text-black">
            Posts
          </button>
          <button className="rounded-full px-5 py-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
            Reels
          </button>
          <button className="rounded-full px-5 py-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
            Tagged
          </button>
        </nav>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.posts.map((post) => (
            <article
              key={post.id}
              className="group relative aspect-square overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-zinc-800 dark:bg-black/50"
            >
              <Image
                src={post.image}
                alt={`${profile.username} post`}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center gap-6 bg-black/40 opacity-0 transition group-hover:opacity-100">
                <p className="text-sm font-semibold text-white">
                  {post.likes.toLocaleString()} likes
                </p>
                <p className="text-sm font-semibold text-white">
                  {post.comments.toLocaleString()} comments
                </p>
              </div>
            </article>
          ))}
        </section>

        {recentPosts.length > 0 && (
          <section className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-black/50">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Recent posts</h2>
                <p className="text-sm text-zinc-500">
                  Fresh from the {profile.name} studio
                </p>
              </div>
              <Link
                href="#"
                className="text-sm font-semibold text-sky-500 hover:text-sky-600"
              >
                View analytics
              </Link>
            </header>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-2xl border border-zinc-200 p-3 dark:border-zinc-800"
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl">
                    <Image
                      src={post.media[0]}
                      alt={post.caption}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-300">
                    {post.caption}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
                    <span>{post.likes.toLocaleString()} likes</span>
                    <span>{post.comments.length} comments</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </section>
    </AppShell>
  );
}

export function generateStaticParams() {
  return profiles.map((profile) => ({ username: profile.username }));
}
