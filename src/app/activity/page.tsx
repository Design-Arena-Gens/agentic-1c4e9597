import { AppShell } from "@/components/app-shell";
import { SuggestionsPanel } from "@/components/suggestions-panel";
import { suggestedUsers } from "@/data/mock-data";

const activities = [
  {
    id: "activity-1",
    text: "studioatlas started following you",
    time: "2 minutes ago",
  },
  {
    id: "activity-2",
    text: "material.mind liked your post",
    time: "1 hour ago",
  },
  {
    id: "activity-3",
    text: "aurora.lens mentioned you in a story",
    time: "3 hours ago",
  },
];

export default function ActivityPage() {
  return (
    <AppShell rightSlot={<SuggestionsPanel suggestions={suggestedUsers} />}>
      <section className="space-y-6 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-black/50">
        <header>
          <h1 className="text-2xl font-semibold">Activity</h1>
          <p className="text-sm text-zinc-500">
            Recent updates from people you follow
          </p>
        </header>
        <ul className="space-y-4 text-sm">
          {activities.map((activity) => (
            <li
              key={activity.id}
              className="flex items-center justify-between rounded-2xl border border-zinc-200 px-4 py-3 dark:border-zinc-800"
            >
              <p className="font-medium text-zinc-700 dark:text-zinc-200">
                {activity.text}
              </p>
              <span className="text-xs text-zinc-500">{activity.time}</span>
            </li>
          ))}
        </ul>
        <button className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white">
          Load more
        </button>
      </section>
    </AppShell>
  );
}
