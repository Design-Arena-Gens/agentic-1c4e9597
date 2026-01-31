"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
} from "lucide-react";

import type { Post } from "@/data/mock-data";
import { cn } from "@/lib/utils";

type PostCardProps = {
  post: Post;
};

export const PostCard = ({ post }: PostCardProps) => {
  const [isLiked, setIsLiked] = useState(Boolean(post.isLiked));
  const [isSaved, setIsSaved] = useState(Boolean(post.isSaved));

  const likesCount = useMemo(
    () => (isLiked ? post.likes + 1 : post.likes),
    [isLiked, post.likes],
  );

  return (
    <article className="space-y-4 rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-black/50">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src={post.author.avatar}
            alt={post.author.name}
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
          />
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span>{post.author.username}</span>
              {post.author.isVerified && (
                <span className="rounded-full bg-sky-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                  Verified
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-500">
              {post.location ?? "Somewhere in the world"} • {post.timeAgo}
            </p>
          </div>
        </div>
        <button className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white">
          <MoreHorizontal className="h-5 w-5" />
          <span className="sr-only">More options</span>
        </button>
      </header>

      <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
        <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto">
          {post.media.map((media, mediaIndex) => (
            <div
              key={media}
              className="relative aspect-square min-w-0 flex-1 snap-center snap-always overflow-hidden bg-black sm:min-w-[480px]"
            >
              <Image
                src={media}
                alt={post.caption}
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="object-cover"
                priority={mediaIndex === 0}
              />
            </div>
          ))}
        </div>
        {post.media.length > 1 && (
          <div className="absolute right-4 top-4 flex gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
            {post.media.length} photos
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLiked((prev) => !prev)}
            className={cn(
              "rounded-full p-2 transition hover:bg-zinc-100 hover:text-red-500 dark:hover:bg-zinc-900",
              isLiked && "text-red-500",
            )}
          >
            <Heart
              className={cn("h-6 w-6", isLiked && "fill-current")}
              aria-hidden="true"
            />
            <span className="sr-only">{isLiked ? "Unlike" : "Like"} post</span>
          </button>
          <button className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">Comment</span>
          </button>
          <button className="rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white">
            <Send className="h-6 w-6" aria-hidden="true" />
            <span className="sr-only">Share</span>
          </button>
        </div>
        <button
          onClick={() => setIsSaved((prev) => !prev)}
          className={cn(
            "rounded-full p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white",
            isSaved && "text-black dark:text-white",
          )}
        >
          <Bookmark
            className={cn("h-6 w-6", isSaved && "fill-current")}
            aria-hidden="true"
          />
          <span className="sr-only">{isSaved ? "Unsave" : "Save"} post</span>
        </button>
      </div>

      <div className="space-y-3 px-1">
        <p className="text-sm font-semibold">{likesCount.toLocaleString()} likes</p>
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <span className="font-semibold">{post.author.username}</span>{" "}
          {post.caption}
        </p>

        <div className="space-y-2">
          {post.comments.map((comment) => (
            <div key={comment.id} className="flex gap-3 text-sm">
              <Image
                src={comment.avatar}
                alt={comment.username}
                width={24}
                height={24}
                className="h-6 w-6 rounded-full object-cover"
              />
              <div className="flex-1">
                <p>
                  <span className="font-semibold">{comment.username}</span>{" "}
                  {comment.text}
                </p>
                <span className="text-xs text-zinc-500">{comment.createdAt}</span>
              </div>
            </div>
          ))}
        </div>

        <button className="text-sm font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
          View all comments
        </button>

        <form className="flex items-center gap-3 rounded-2xl border border-zinc-200 px-3 py-2 text-sm transition focus-within:border-zinc-300 dark:border-zinc-800 dark:focus-within:border-zinc-700">
          <input
            type="text"
            placeholder="Add a comment..."
            className="flex-1 bg-transparent outline-none"
          />
          <button
            type="submit"
            className="font-semibold text-sky-500 transition hover:text-sky-600"
          >
            Post
          </button>
        </form>
      </div>
    </article>
  );
};
