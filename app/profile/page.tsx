"use client";

import { useState } from "react";
import { Settings, Star, MapPin, Calendar, ShieldCheck, ChevronRight, Heart, Bell, TrendingUp, Award, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/bottom-nav";
import Link from "next/link";

const REVIEWS = [
  { id: 1, reviewer: "Sara A.", rating: 5, comment: "Very professional and fast. The apartment was spotless!", date: "2 days ago", type: "Task" },
  { id: 2, reviewer: "Ahmed M.", rating: 5, comment: "Excellent translation, delivered 2 days early. Will hire again.", date: "1 week ago", type: "Task" },
  { id: 3, reviewer: "Layla K.", rating: 4, comment: "Good work overall, minor delay but quality was excellent.", date: "2 weeks ago", type: "Marketplace" },
];

const AVAILABILITY = ["Mon", "Tue", "Wed", "Thu", "Fri"];

export default function ProfilePage() {
  const [availDays, setAvailDays] = useState<Set<string>>(new Set(AVAILABILITY));
  const [activeTab, setActiveTab] = useState<"reviews" | "tasks" | "items">("reviews");

  const user = {
    name: "Fatima Al-Hassan",
    username: "@fatima_h",
    country: "UAE", city: "Dubai",
    memberSince: "March 2024",
    verified: true,
    kycVerified: true,
    rating: 4.9,
    totalRatings: 47,
    tasksCompleted: 32,
    itemsSold: 15,
    responseTime: "~1 hour",
    level: "top",
    referrals: 8,
    loyaltyPoints: 1240,
  };

  const levelColors: Record<string, string> = {
    top: "bg-amber-100 text-amber-800 border-amber-300",
    trusted: "bg-green-100 text-green-800",
    rising: "bg-blue-100 text-blue-800",
  };

  const toggleDay = (day: string) =>
    setAvailDays(prev => { const n = new Set(prev); n.has(day) ? n.delete(day) : n.add(day); return n; });

  const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-5">
          <div className="flex items-center justify-between mb-5">
            <h1 className="text-xl font-bold">My Profile</h1>
            <Link href="/notifications/settings">
              <Button variant="ghost" size="icon" className="text-primary-foreground/80"><Settings className="h-5 w-5" /></Button>
            </Link>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 space-y-1.5">
              <h2 className="text-xl font-bold">{user.name}</h2>
              <p className="text-sm opacity-75">{user.username}</p>
              <div className="flex flex-wrap gap-1.5">
                {user.kycVerified && (
                  <Badge className="text-xs bg-white/20 text-white border-0 gap-1">
                    <ShieldCheck className="h-3 w-3" /> KYC Verified
                  </Badge>
                )}
                <Badge className={`text-xs border ${levelColors[user.level]}`}>
                  🏆 Top Rated
                </Badge>
              </div>
              <div className="flex gap-3 text-xs opacity-80">
                <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{user.city}, {user.country}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />Since {user.memberSince}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Stats card */}
      <section className="container mx-auto px-4 -mt-4">
        <Card className="p-4">
          <div className="grid grid-cols-4 divide-x divide-border text-center">
            <div className="px-1">
              <div className="flex items-center justify-center gap-0.5 text-yellow-500"><Star className="h-3.5 w-3.5 fill-current" /><p className="font-bold">{user.rating}</p></div>
              <p className="text-xs text-muted-foreground">{user.totalRatings} reviews</p>
            </div>
            <div className="px-1">
              <p className="font-bold">{user.tasksCompleted}</p>
              <p className="text-xs text-muted-foreground">Tasks</p>
            </div>
            <div className="px-1">
              <p className="font-bold">{user.itemsSold}</p>
              <p className="text-xs text-muted-foreground">Sold</p>
            </div>
            <div className="px-1">
              <p className="font-bold">{user.responseTime}</p>
              <p className="text-xs text-muted-foreground">Response</p>
            </div>
          </div>
        </Card>
      </section>

      <main className="container mx-auto px-4 py-4 space-y-4">

        {/* Loyalty & Referral */}
        <Card className="p-4 space-y-3 bg-gradient-to-r from-amber-50 to-yellow-50 border-amber-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-600" />
              <p className="font-semibold text-amber-900">Loyalty & Rewards</p>
            </div>
            <Badge className="bg-amber-500 text-white">{user.loyaltyPoints} pts</Badge>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-white/60 rounded-lg p-2.5 space-y-0.5">
              <div className="flex items-center gap-1.5 text-amber-700"><Users className="h-3.5 w-3.5" /><span className="font-medium">Referrals</span></div>
              <p className="text-xl font-bold text-amber-800">{user.referrals}</p>
              <p className="text-xs text-amber-600">friends joined</p>
            </div>
            <div className="bg-white/60 rounded-lg p-2.5 space-y-0.5">
              <div className="flex items-center gap-1.5 text-amber-700"><TrendingUp className="h-3.5 w-3.5" /><span className="font-medium">Discount</span></div>
              <p className="text-xl font-bold text-amber-800">3%</p>
              <p className="text-xs text-amber-600">fee reduction earned</p>
            </div>
          </div>
          <Button size="sm" className="w-full bg-amber-500 hover:bg-amber-600 text-white">🎁 Invite friends — earn 50 pts each</Button>
        </Card>

        {/* Availability Calendar */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" />
            <p className="font-semibold">Availability</p>
          </div>
          <div className="flex gap-1.5">
            {DAYS.map(d => (
              <button key={d} onClick={() => toggleDay(d)} className={`flex-1 py-1.5 rounded-md text-xs font-medium transition-all ${availDays.has(d) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                {d.charAt(0)}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Tap days to toggle. Clients see your availability before booking.</p>
        </Card>

        {/* Activity */}
        <Card className="divide-y divide-border">
          {[
            { label: "My Tasks", icon: "📋", href: "/tasks" },
            { label: "My Listings", icon: "🛍️", href: "/marketplace" },
            { label: "Saved Items", icon: "❤️", href: "/saved" },
            { label: "Transaction History", icon: "💳", href: "/wallet" },
            { label: "Dispute Center", icon: "⚖️", href: "/disputes" },
            { label: "Notification Settings", icon: "🔔", href: "/notifications/settings" },
          ].map(item => (
            <Link key={item.label} href={item.href}>
              <div className="flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors">
                <span className="text-sm">{item.icon} {item.label}</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </div>
            </Link>
          ))}
        </Card>

        {/* Reviews tabs */}
        <div className="space-y-3">
          <div className="flex gap-1 bg-muted rounded-lg p-1">
            {(["reviews","tasks","items"] as const).map(t => (
              <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 text-xs py-1.5 rounded-md font-medium capitalize transition-all ${activeTab === t ? "bg-background shadow-sm" : "text-muted-foreground"}`}>
                {t}
              </button>
            ))}
          </div>

          {activeTab === "reviews" && REVIEWS.map(r => (
            <Card key={r.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-sm">{r.reviewer.charAt(0)}</div>
                  <div>
                    <p className="font-semibold text-sm">{r.reviewer}</p>
                    <Badge variant="outline" className="text-xs">{r.type}</Badge>
                  </div>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({length: r.rating}).map((_,i) => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />)}
                </div>
              </div>
              <p className="text-sm text-muted-foreground">{r.comment}</p>
              <p className="text-xs text-muted-foreground">{r.date}</p>
            </Card>
          ))}

          {activeTab !== "reviews" && (
            <Card className="p-8 text-center text-muted-foreground text-sm">
              No {activeTab} yet
            </Card>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
