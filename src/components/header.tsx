import Link from "next/link";
import { Search } from "lucide-react";
import Image from "next/image";

import { navItems } from "./sidebar-nav";

export const Header = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/60 lg:hidden">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center gap-3 px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="Lumina"
            width={36}
            height={36}
          />
          <span className="text-lg font-semibold tracking-tight">Lumina</span>
        </Link>
        <label className="flex flex-1 items-center gap-2 rounded-xl border border-zinc-200 bg-zinc-100 px-3 py-2 text-sm text-zinc-500 focus-within:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:focus-within:border-zinc-700">
          <Search className="h-4 w-4" />
          <input
            className="w-full bg-transparent outline-none"
            placeholder="Search"
            type="search"
            name="search"
          />
        </label>
        <nav className="flex items-center gap-3 text-zinc-500">
          {navItems.slice(0, 3).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full p-2 hover:bg-zinc-100 hover:text-black dark:hover:bg-zinc-900 dark:hover:text-white"
            >
              <item.icon className="h-6 w-6" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};
