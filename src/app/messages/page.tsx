import Image from "next/image";

import { AppShell } from "@/components/app-shell";

const conversations = [
  {
    id: "conversation-1",
    username: "studioatlas",
    name: "Atlas Studio",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=facearea&w=200&h=200&q=80",
    preview: "Loving the lighting direction—sending references now.",
    unread: 2,
    messages: [
      {
        id: "msg-1",
        author: "them",
        text: "Loving the lighting direction—sending references now.",
        time: "3:41 PM",
      },
      {
        id: "msg-2",
        author: "me",
        text: "Amazing! I'll sketch some layout options tonight.",
        time: "3:32 PM",
      },
      {
        id: "msg-3",
        author: "them",
        text: "Can we go moodier with the tones?",
        time: "3:28 PM",
      },
    ],
  },
  {
    id: "conversation-2",
    username: "material.mind",
    name: "Material Mind",
    avatar:
      "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=200&h=200&q=80",
    preview: "Sending over the latest samples for review ✨",
    unread: 0,
    messages: [],
  },
  {
    id: "conversation-3",
    username: "aurora.lens",
    name: "Aurora Lens",
    avatar:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=facearea&w=200&h=200&q=80",
    preview: "This location has your name on it. Shooting next month?",
    unread: 0,
    messages: [],
  },
];

export default function MessagesPage() {
  const activeConversation = conversations[0];

  return (
    <AppShell
      rightSlot={
        <aside className="sticky top-6 hidden h-[calc(100vh-7rem)] w-80 flex-col rounded-3xl border border-zinc-200 bg-white p-6 text-sm text-zinc-500 shadow-sm dark:border-zinc-800 dark:bg-black/50 xl:flex">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Message Requests
          </h2>
          <p className="mt-2 leading-6">
            Approve new requests to start collaborating. Your upcoming projects
            will appear here.
          </p>
          <button className="mt-auto rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200">
            Review requests
          </button>
        </aside>
      }
    >
      <section className="grid gap-6 lg:grid-cols-[320px,1fr]">
        <aside className="flex h-[720px] flex-col rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-black/50">
          <div className="border-b border-zinc-200 p-4 dark:border-zinc-800">
            <h1 className="text-lg font-semibold">Messages</h1>
            <p className="text-sm text-zinc-500">Collaborate with your circle</p>
            <div className="mt-3 rounded-2xl bg-zinc-100 p-2 text-sm text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">
              Search conversations
            </div>
          </div>
          <ul className="flex-1 space-y-1 overflow-y-auto p-2">
            {conversations.map((conversation) => (
              <li key={conversation.id}>
                <button className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition hover:bg-zinc-100 dark:hover:bg-zinc-900">
                  <span className="relative">
                    <Image
                      src={conversation.avatar}
                      alt={conversation.username}
                      width={48}
                      height={48}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    {conversation.unread > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-xs font-semibold text-white">
                        {conversation.unread}
                      </span>
                    )}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">
                      {conversation.name}
                    </p>
                    <p className="text-xs text-zinc-500">
                      {conversation.preview}
                    </p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
          <button className="m-4 rounded-2xl border border-dashed border-zinc-300 px-4 py-2 text-sm font-semibold text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-600 dark:hover:text-zinc-100">
            Start new message
          </button>
        </aside>

        <section className="flex h-[720px] flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-black/50">
          <header className="flex items-center justify-between border-b border-zinc-200 p-5 dark:border-zinc-800">
            <div className="flex items-center gap-3">
              <Image
                src={activeConversation.avatar}
                alt={activeConversation.username}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold">
                  {activeConversation.name}
                </p>
                <p className="text-xs text-zinc-500">
                  Active now • {activeConversation.username}
                </p>
              </div>
            </div>
            <button className="text-sm font-semibold text-sky-500 hover:text-sky-600">
              View profile
            </button>
          </header>
          <div className="flex-1 space-y-4 overflow-y-auto p-6">
            {activeConversation.messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.author === "me"
                    ? "flex justify-end"
                    : "flex justify-start"
                }
              >
                <div
                  className={
                    message.author === "me"
                      ? "rounded-3xl rounded-tr-md bg-zinc-900 px-4 py-3 text-sm text-white shadow-sm dark:bg-zinc-100 dark:text-black"
                      : "rounded-3xl rounded-tl-md bg-zinc-100 px-4 py-3 text-sm text-zinc-700 shadow-sm dark:bg-zinc-900 dark:text-zinc-200"
                  }
                >
                  <p>{message.text}</p>
                  <span className="mt-1 block text-xs text-zinc-400">
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <form className="m-4 flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm transition focus-within:border-zinc-300 dark:border-zinc-800 dark:bg-black/60 dark:focus-within:border-zinc-700">
            <input
              type="text"
              placeholder="Message..."
              className="flex-1 bg-transparent outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-zinc-900 px-4 py-2 font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-black dark:hover:bg-zinc-200"
            >
              Send
            </button>
          </form>
        </section>
      </section>
    </AppShell>
  );
}
