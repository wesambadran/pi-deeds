"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRouter } from "next/navigation";

const SETTINGS = [
  { key: "messages", label: "💬 New messages", desc: "When someone messages you" },
  { key: "escrow_release", label: "💰 Payment released", desc: "When escrow is released to you" },
  { key: "escrow_funded", label: "🔒 Escrow funded", desc: "When a buyer pays for your service" },
  { key: "task_match", label: "🎯 Task matches", desc: "Tasks that match your skills" },
  { key: "price_drop", label: "📉 Price drops", desc: "Saved items that drop in price" },
  { key: "reviews", label: "⭐ New reviews", desc: "When someone reviews you" },
  { key: "cancellations", label: "⚠️ Cancellations", desc: "Task or item cancellation alerts" },
  { key: "promotions", label: "🎉 Campaigns & offers", desc: "Seasonal campaigns and promotions" },
  { key: "system", label: "🔔 System updates", desc: "Platform updates and announcements" },
];

export default function NotifSettingsPage() {
  const router = useRouter();
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    Object.fromEntries(SETTINGS.map(s => [s.key, true]))
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}><ArrowLeft className="h-5 w-5" /></Button>
          <h1 className="text-lg font-bold">Notification Settings</h1>
        </div>
      </header>
      <main className="container mx-auto px-4 py-4">
        <Card className="divide-y divide-border">
          {SETTINGS.map(s => (
            <div key={s.key} className="flex items-center justify-between p-4">
              <div>
                <p className="font-medium text-sm">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.desc}</p>
              </div>
              <button
                onClick={() => setEnabled(e => ({ ...e, [s.key]: !e[s.key] }))}
                className={`relative w-11 h-6 rounded-full transition-colors ${enabled[s.key] ? "bg-primary" : "bg-muted"}`}
              >
                <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${enabled[s.key] ? "translate-x-5" : "translate-x-0"}`} />
              </button>
            </div>
          ))}
        </Card>
      </main>
    </div>
  );
}
