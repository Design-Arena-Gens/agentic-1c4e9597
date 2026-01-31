import type { ReactNode } from "react";

import { Header } from "./header";
import { MobileNav } from "./mobile-nav";
import { SidebarNav } from "./sidebar-nav";

type AppShellProps = {
  children: ReactNode;
  rightSlot?: ReactNode;
};

export const AppShell = ({ children, rightSlot }: AppShellProps) => {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto flex w-full max-w-6xl gap-6 px-4 pb-24 pt-6 sm:pt-10 lg:pb-12">
        <SidebarNav />
        <main className="flex-1">{children}</main>
        {rightSlot}
      </div>
      <MobileNav />
    </div>
  );
};
