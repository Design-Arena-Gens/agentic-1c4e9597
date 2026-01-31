import { AppShell } from "@/components/app-shell";

export default function CreatePage() {
  return (
    <AppShell>
      <section className="flex h-[680px] flex-col justify-between rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center shadow-sm dark:border-zinc-700 dark:bg-black/40">
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold">Create new post</h1>
          <p className="text-sm text-zinc-500">
            Drag photos and videos here or tap below to upload.
          </p>
        </div>
        <button className="mx-auto rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200">
          Select from computer
        </button>
      </section>
    </AppShell>
  );
}
