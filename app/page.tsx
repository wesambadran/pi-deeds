"use client";

import { useState } from "react";
import { Plus, Bell, Search, Briefcase, ShoppingBag, Star, MapPin, Clock, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/bottom-nav";
import Link from "next/link";

const FEATURED_TASKS = [
  { id: 1, title: "Arabic to English legal translation", category: "🌐 Translation", price: 60, piPrice: 240, city: "Dubai", country: "UAE", urgent: true, poster: "Fatima K.", rating: 4.9, verified: true },
  { id: 2, title: "Home deep cleaning before Eid", category: "🧹 Cleaning", price: 100, piPrice: 400, city: "Kuwait City", country: "Kuwait", urgent: true, poster: "Sara A.", rating: 4.7, verified: true },
  { id: 3, title: "Math tutoring for university entrance", category: "📚 Education", price: 60, piPrice: 240, city: "Amman", country: "Jordan", urgent: false, poster: "Yousef B.", rating: 4.8, verified: false },
];

const FEATURED_ITEMS = [
  { id: 1, name: "Samsung Galaxy S23", price: 650, piPrice: 2600, condition: "Like New", city: "Cairo", category: "📱", saved: false },
  { id: 2, name: "Wooden Kitchenware Set", price: 90, piPrice: 360, condition: "New", city: "Riyadh", category: "🍽️", saved: true },
  { id: 3, name: "Trek Mountain Bike", price: 320, piPrice: 1280, condition: "Good", city: "Dubai", category: "⚽", saved: false },
  { id: 4, name: "Moroccan Handmade Carpet", price: 280, piPrice: 1120, condition: "New", city: "Marrakech", category: "🖼️", saved: false },
];

const CAMPAIGNS = [
  { title: "🌙 Ramadan Rush", desc: "Double rewards on cleaning & cooking tasks", color: "from-emerald-500 to-teal-600", days: 3 },
  { title: "🎓 Study Season", desc: "Special rates on tutoring & education", color: "from-blue-500 to-indigo-600", days: 7 },
];

export default function HomePage() {
  const [savedItems, setSavedItems] = useState<Set<number>>(new Set([2]));
  const [activeTab, setActiveTab] = useState<"tasks" | "trading">("tasks");

  const toggleSave = (id: number) => {
    setSavedItems(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">D</span>
            </div>
            <h1 className="text-lg font-bold text-primary">Deeds</h1>
          </div>
          <div className="flex items-center gap-1">
            <Link href="/notifications">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </Button>
            </Link>
            <Link href="/tasks">
              <Button variant="ghost" size="icon"><Search className="h-5 w-5" /></Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 space-y-6">

        {/* Seasonal Campaigns */}
        <section className="space-y-2">
          {CAMPAIGNS.map((c, i) => (
            <div key={i} className={`bg-gradient-to-r ${c.color} rounded-xl p-4 text-white`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-base">{c.title}</p>
                  <p className="text-sm opacity-90">{c.desc}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-75">Ends in</p>
                  <p className="font-bold">{c.days}d</p>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Quick Actions */}
        <section className="grid grid-cols-2 gap-3">
          <Link href="/tasks/post">
            <Card className="p-4 space-y-2 hover:bg-muted/50 transition-colors cursor-pointer border-primary/20">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Plus className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold text-sm">Post a Task</h3>
              <p className="text-xs text-muted-foreground">Request help or offer service</p>
            </Card>
          </Link>
          <Link href="/marketplace/sell">
            <Card className="p-4 space-y-2 hover:bg-muted/50 transition-colors cursor-pointer border-green-200">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <ShoppingBag className="h-5 w-5 text-green-600" />
              </div>
              <h3 className="font-semibold text-sm">List an Item</h3>
              <p className="text-xs text-muted-foreground">Sell in the halal marketplace</p>
            </Card>
          </Link>
        </section>

        {/* Tabs */}
        <section>
          <div className="flex gap-1 bg-muted rounded-lg p-1 mb-4">
            <button onClick={() => setActiveTab("tasks")} className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-sm font-medium transition-all ${activeTab === "tasks" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>
              <Briefcase className="h-4 w-4" /> Tasks
            </button>
            <button onClick={() => setActiveTab("trading")} className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-sm font-medium transition-all ${activeTab === "trading" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground"}`}>
              <ShoppingBag className="h-4 w-4" /> Trading
            </button>
          </div>

          {activeTab === "tasks" && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-1"><TrendingUp className="h-4 w-4 text-primary" /> Featured Tasks</h3>
                <Link href="/tasks"><Button variant="ghost" size="sm" className="text-xs">View All</Button></Link>
              </div>
              {FEATURED_TASKS.map(task => (
                <Card key={task.id} className="p-4 space-y-3 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary" className="text-xs">{task.category}</Badge>
                        {task.urgent && <Badge className="text-xs bg-red-500 text-white">🔴 Urgent</Badge>}
                      </div>
                      <h4 className="font-semibold text-sm leading-snug">{task.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{task.city}, {task.country}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{task.poster.charAt(0)}</div>
                        <span className="text-xs font-medium">{task.poster}</span>
                        {task.verified && <ShieldCheck className="h-3.5 w-3.5 text-green-500" />}
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-auto" />
                        <span className="text-xs">{task.rating}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">${task.price}</p>
                      <p className="text-xs text-muted-foreground">{task.piPrice}π</p>
                      <Button size="sm" className="mt-2 w-full text-xs">Apply</Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "trading" && (
            <div className="space-y-3">
              {/* Halal Notice */}
              <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-200">
                <ShieldCheck className="h-4 w-4 text-green-600 flex-shrink-0" />
                <p className="text-xs text-green-700"><span className="font-semibold">Halal Marketplace:</span> No alcohol, pork, or haram items allowed.</p>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-1"><Zap className="h-4 w-4 text-amber-500" /> Featured Items</h3>
                <Link href="/marketplace"><Button variant="ghost" size="sm" className="text-xs">View All</Button></Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {FEATURED_ITEMS.map(item => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="aspect-square bg-muted relative flex items-center justify-center text-5xl">
                      {item.category}
                      <button onClick={(e) => { e.stopPropagation(); toggleSave(item.id); }} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 flex items-center justify-center text-base shadow">
                        {savedItems.has(item.id) ? "❤️" : "🤍"}
                      </button>
                    </div>
                    <div className="p-3 space-y-1">
                      <p className="font-semibold text-sm leading-snug line-clamp-1">{item.name}</p>
                      <Badge variant="outline" className="text-xs">{item.condition}</Badge>
                      <p className="font-bold text-primary">${item.price} <span className="text-xs text-muted-foreground font-normal">{item.piPrice}π</span></p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{item.city}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Trust Banner */}
        <section>
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">Protected by Escrow</p>
                <p className="text-xs text-muted-foreground mt-1">Your payment is held safely until you confirm task or item delivery. Powered by Pi Network.</p>
              </div>
            </div>
          </Card>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
