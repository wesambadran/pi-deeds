"use client";

import { useState } from "react";
import { ArrowLeft, Bell, ShieldCheck, MessageCircle, Star, DollarSign, Tag, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { BottomNav } from "@/components/bottom-nav";

type NotifType = "message" | "escrow" | "review" | "price_drop" | "task_match" | "cancellation" | "system";

interface Notification {
  id: number;
  type: NotifType;
  title: string;
  body: string;
  time: string;
  read: boolean;
  action?: string;
}

const NOTIFS: Notification[] = [
  { id: 1, type: "escrow", title: "💰 Payment Released!", body: "Sara A. confirmed completion. $95.00 has been released to your wallet.", time: "2 min ago", read: false, action: "View Wallet" },
  { id: 2, type: "message", title: "💬 New message from Ahmed M.", body: "\"Can you come at 9 AM instead of 10? The truck arrives early.\"", time: "15 min ago", read: false, action: "Reply" },
  { id: 3, type: "task_match", title: "🎯 Task matches your skills", body: "New: Arabic→English legal translation in Dubai — $60. You are a 96% match.", time: "1 hour ago", read: false, action: "View Task" },
  { id: 4, type: "price_drop", title: "📉 Price drop on saved item", body: "Samsung Galaxy S23 in Cairo dropped from $700 to $650. Still available.", time: "3 hours ago", read: true, action: "View Item" },
  { id: 5, type: "review", title: "⭐ You received a 5-star review", body: "Fatima K. left a review: \"Excellent translation, very professional and fast!\"", time: "Yesterday", read: true, action: "See Review" },
  { id: 6, type: "cancellation", title: "⚠️ Task cancelled — fee applied", body: "Omar T. cancelled less than 4 hours before start. A $18 cancellation fee was charged to them.", time: "Yesterday", read: true, action: "View Details" },
  { id: 7, type: "escrow", title: "🔒 Escrow funded", body: "Yousef B. paid $60 for your tutoring service. Funds held safely in escrow.", time: "2 days ago", read: true, action: "View Task" },
  { id: 8, type: "system", title: "🏆 You've been promoted!", body: "Congratulations! You've earned the Trusted badge. You now appear higher in search results.", time: "3 days ago", read: true },
];

const TYPE_ICONS: Record<NotifType, { icon: JSX.Element; bg: string }> = {
  message: { icon: <MessageCircle className="h-5 w-5" />, bg: "bg-blue-100 text-blue-600" },
  escrow: { icon: <ShieldCheck className="h-5 w-5" />, bg: "bg-green-100 text-green-600" },
  review: { icon: <Star className="h-5 w-5" />, bg: "bg-yellow-100 text-yellow-600" },
  price_drop: { icon: <Tag className="h-5 w-5" />, bg: "bg-purple-100 text-purple-600" },
  task_match: { icon: <Bell className="h-5 w-5" />, bg: "bg-primary/10 text-primary" },
  cancellation: { icon: <X className="h-5 w-5" />, bg: "bg-red-100 text-red-600" },
  system: { icon: <DollarSign className="h-5 w-5" />, bg: "bg-amber-100 text-amber-600" },
};

export default function NotificationsPage() {
  const router = useRouter();
  const [notifs, setNotifs] = useState(NOTIFS);
  const unread = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, read: true })));
  const dismiss = (id: number) => setNotifs(notifs.filter(n => n.id !== id));

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-bold flex-1">Notifications</h1>
          {unread > 0 && <Badge>{unread} new</Badge>}
          {unread > 0 && <Button variant="ghost" size="sm" className="text-xs" onClick={markAllRead}>Mark all read</Button>}
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 space-y-2">
        {notifs.length === 0 ? (
          <div className="text-center py-16">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-30" />
            <p className="text-muted-foreground">No notifications yet</p>
          </div>
        ) : notifs.map(n => {
          const cfg = TYPE_ICONS[n.type];
          return (
            <Card key={n.id} className={`p-3 transition-colors ${!n.read ? "bg-primary/5 border-primary/20" : ""}`}>
              <div className="flex items-start gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                  {cfg.icon}
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold leading-snug">{n.title}</p>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {!n.read && <div className="w-2 h-2 rounded-full bg-primary" />}
                      <Button variant="ghost" size="icon" className="h-6 w-6 -mr-1" onClick={() => dismiss(n.id)}>
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{n.body}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{n.time}</span>
                    {n.action && (
                      <Button variant="outline" size="sm" className="h-6 text-xs px-2">{n.action}</Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </main>
      <BottomNav />
    </div>
  );
}
