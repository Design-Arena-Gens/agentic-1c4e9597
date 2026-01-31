import { AppShell } from "@/components/app-shell";
import { PostCard } from "@/components/post-card";
import { StoryStrip } from "@/components/story-strip";
import { SuggestionsPanel } from "@/components/suggestions-panel";
import { posts, stories, suggestedUsers } from "@/data/mock-data";

export default function Home() {
  return (
    <AppShell rightSlot={<SuggestionsPanel suggestions={suggestedUsers} />}>
      <div className="space-y-6">
        <StoryStrip stories={stories} />
        <div className="space-y-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </AppShell>
  );
}
