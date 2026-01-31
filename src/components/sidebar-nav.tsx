import Link from "next/link";
import Image from "next/image";
import {
  Compass,
  Heart,
  Home,
  MessageCircle,
  PlusSquare,
  Search,
  UserRound,
  Video,
} from "lucide-react";

import { cn } from "@/lib/utils";

type NavItem = {
  title: string;
  href: string;
  icon: typeof Home;
  badge?: string;
};

export const navItems: NavItem[] = [
  { title: "Home", href: "/", icon: Home },
  { title: "Explore", href: "/explore", icon: Compass },
  { title: "Reels", href: "/reels", icon: Video, badge: "New" },
  { title: "Messages", href: "/messages", icon: MessageCircle, badge: "3" },
  { title: "Notifications", href: "/activity", icon: Heart },
  { title: "Create", href: "/create", icon: PlusSquare },
  { title: "Profile", href: "/profile/designmia", icon: UserRound },
  { title: "Search", href: "/search", icon: Search },
];

type SidebarNavProps = {
  className?: string;
};

export const SidebarNav = ({ className }: SidebarNavProps) => {
  return (
    <aside
      className={cn(
        "sticky top-4 hidden h-[calc(100vh-2rem)] w-64 flex-col justify-between rounded-3xl border border-zinc-200 bg-white px-5 py-6 dark:border-zinc-800 dark:bg-black/60 xl:flex",
        className,
      )}
    >
      <div className="space-y-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.svg"
            alt="Lumina"
            width={36}
            height={36}
            className="rounded-xl"
          />
          <span className="text-xl font-semibold tracking-tight">Lumina</span>
        </Link>
        <nav className="space-y-1 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
            >
              <span className="flex items-center gap-3">
                <item.icon className="h-5 w-5" />
                {item.title}
              </span>
              {item.badge && (
                <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-xs text-white dark:bg-zinc-100 dark:text-black">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
        </nav>
      </div>
      <div className="space-y-4 border-t border-dashed border-zinc-200 pt-4 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <p className="font-medium text-zinc-700 dark:text-zinc-200">
          Switch to professional
        </p>
        <p>© {new Date().getFullYear()} Lumina • Crafted for creators</p>
      </div>
    </aside>
  );
};
