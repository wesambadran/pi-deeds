"use client";

import { Home, Search, Plus, MessageCircle, User, Wallet } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const NAV = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/tasks", icon: Search, label: "Browse" },
  { href: "/tasks/post", icon: Plus, label: "Post", isAction: true },
  { href: "/messages", icon: MessageCircle, label: "Chats", badge: 2 },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur border-t border-border">
      <div className="container mx-auto h-16 flex items-center justify-around px-1">
        {NAV.map(({ href, icon: Icon, label, isAction, badge }) => {
          const active = pathname === href;
          if (isAction) {
            return (
              <Link key={href} href={href} className="flex-1 flex justify-center">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                  <Icon className="h-6 w-6 text-primary-foreground" />
                </div>
              </Link>
            );
          }
          return (
            <Link key={href} href={href} className="flex-1 flex justify-center">
              <div className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg transition-colors ${active ? "text-primary" : "text-muted-foreground"}`}>
                <div className="relative">
                  <Icon className="h-5 w-5" />
                  {badge && (
                    <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
                      {badge}
                    </span>
                  )}
                </div>
                <span className="text-xs">{label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
