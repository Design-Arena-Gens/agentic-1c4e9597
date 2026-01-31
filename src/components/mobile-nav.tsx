import Link from "next/link";
import {
  Compass,
  Heart,
  Home,
  MessageCircle,
  PlusSquare,
  Search,
  UserRound,
} from "lucide-react";

const items = [
  { title: "Home", icon: Home, href: "/" },
  { title: "Search", icon: Search, href: "/search" },
  { title: "Create", icon: PlusSquare, href: "/create" },
  { title: "Reels", icon: Compass, href: "/explore" },
  { title: "Messages", icon: MessageCircle, href: "/messages" },
  { title: "Profile", icon: UserRound, href: "/profile/designmia" },
  { title: "Notifications", icon: Heart, href: "/activity" },
];

export const MobileNav = () => {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 flex h-16 items-center justify-around border-t border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-black/80 lg:hidden">
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          className="flex h-12 w-12 items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-100 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
        >
          <item.icon className="h-5 w-5" />
          <span className="sr-only">{item.title}</span>
        </Link>
      ))}
    </nav>
  );
};
