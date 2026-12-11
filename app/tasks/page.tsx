"use client";
import { useState } from "react";
import { Search, Filter, MapPin, Clock, Star, ChevronDown, ShieldCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BottomNav } from "@/components/bottom-nav";
import { COUNTRIES_CITIES, TASK_CATEGORIES } from "@/lib/data";
import Link from "next/link";

const TASKS = [
  { id: 1, title: "Move furniture to new apartment", description: "Need help moving a couch, dining table, and boxes to my new place 5 miles away.", category: "transportation_delivery", price: 80, piPrice: 320, country: "Egypt", city: "Cairo", timeframe: "This weekend", urgent: true, poster: "Ahmed M.", rating: 4.8, verified: true, taskType: "need", level: "trusted", packages: [{name:"Basic",price:80,desc:"2hr moving help"},{name:"Standard",price:130,desc:"Full day move"},{name:"Premium",price:200,desc:"Pack, move & unpack"}] },
  { id: 2, title: "Arabic to English translation", description: "Legal document (4 pages) needs accurate translation from Arabic to English.", category: "digital_creative_services", price: 60, piPrice: 240, country: "UAE", city: "Dubai", timeframe: "Within 3 days", urgent: false, poster: "Fatima K.", rating: 4.9, verified: true, taskType: "offer", level: "top", packages: [{name:"Basic",price:60,desc:"1-2 pages"},{name:"Standard",price:100,desc:"Up to 5 pages"},{name:"Premium",price:180,desc:"Full document + certified"}] },
  { id: 3, title: "Website design consultation", description: "Need feedback on small business website design and branding.", category: "digital_creative_services", price: 120, piPrice: 480, country: "Saudi Arabia", city: "Riyadh", timeframe: "Flexible", urgent: false, poster: "Omar T.", rating: 5.0, verified: true, taskType: "offer", level: "top", packages: [{name:"Basic",price:120,desc:"1hr call"},{name:"Standard",price:200,desc:"Full review + report"},{name:"Premium",price:350,desc:"Full redesign plan"}] },
  { id: 4, title: "Home deep cleaning before Eid", description: "Deep cleaning needed for 4-bedroom villa before Eid celebrations.", category: "personal_household_support", price: 100, piPrice: 400, country: "Kuwait", city: "Kuwait City", timeframe: "Tomorrow", urgent: true, poster: "Sara A.", rating: 4.7, verified: true, taskType: "need", level: "rising", packages: [{name:"Basic",price:100,desc:"Standard clean"},{name:"Standard",price:160,desc:"Deep clean"},{name:"Premium",price:220,desc:"Deep clean + windows"}] },
  { id: 5, title: "Math tutoring for university entrance", description: "Student needs intensive calculus and statistics help for entrance exam.", category: "academic_educational_support", price: 60, piPrice: 240, country: "Jordan", city: "Amman", timeframe: "Next week", urgent: false, poster: "Yousef B.", rating: 4.8, verified: false, taskType: "offer", level: "rising", packages: [{name:"Basic",price:60,desc:"1hr session"},{name:"Standard",price:100,desc:"3hr sessions"},{name:"Premium",price:250,desc:"Full exam prep"}] },
  { id: 6, title: "Car AC repair", description: "Car AC not cooling. Need experienced mechanic to diagnose and fix.", category: "home_maintenance_repairs", price: 90, piPrice: 360, country: "Morocco", city: "Casablanca", timeframe: "This week", urgent: false, poster: "Karim D.", rating: 4.6, verified: true, taskType: "need", level: "trusted", packages: [{name:"Basic",price:90,desc:"Diagnosis only"},{name:"Standard",price:200,desc:"Diagnosis + fix"},{name:"Premium",price:320,desc:"Full AC service"}] },
];

const LEVEL_BADGES: Record<string, string> = {
  new: "",
  rising: "⭐ Rising",
  trusted: "🔵 Trusted",
  top: "🏆 Top Rated",
};

export default function TasksPage() {
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedTask, setSelectedTask] = useState<typeof TASKS[0] | null>(null);
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [typeFilter, setTypeFilter] = useState<"all" | "need" | "offer">("all");

  const cities = country ? COUNTRIES_CITIES[country] || [] : [];
  const activeFilters = [country, city, category].filter(Boolean).length;

  const filtered = TASKS.filter(t => {
    if (country && t.country !== country) return false;
    if (city && t.city !== city) return false;
    if (category && t.category !== category) return false;
    if (typeFilter !== "all" && t.taskType !== typeFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-3 space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Browse Tasks</h1>
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-4 w-4" />
              Filter
              {activeFilters > 0 && <Badge className="h-4 w-4 p-0 flex items-center justify-center text-xs rounded-full">{activeFilters}</Badge>}
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search tasks..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          {showFilters && (
            <div className="space-y-2 pb-1 border-t pt-2">
              <div className="grid grid-cols-2 gap-2">
                <div className="relative">
                  <select className="w-full h-9 rounded-md border border-input bg-background px-2 py-1 text-sm appearance-none pr-7" value={country} onChange={e => { setCountry(e.target.value); setCity(""); }}>
                    <option value="">All Countries</option>
                    {Object.keys(COUNTRIES_CITIES).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
                </div>
                <div className="relative">
                  <select className="w-full h-9 rounded-md border border-input bg-background px-2 py-1 text-sm appearance-none pr-7" value={city} onChange={e => setCity(e.target.value)} disabled={!country}>
                    <option value="">All Cities</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
                </div>
              </div>
              <div className="relative">
                <select className="w-full h-9 rounded-md border border-input bg-background px-2 py-1 text-sm appearance-none pr-7" value={category} onChange={e => setCategory(e.target.value)}>
                  <option value="">All Task Types</option>
                  {TASK_CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-muted-foreground pointer-events-none" />
              </div>
              {activeFilters > 0 && <Button variant="ghost" size="sm" className="text-destructive text-xs h-7" onClick={() => { setCountry(""); setCity(""); setCategory(""); }}>Clear filters</Button>}
            </div>
          )}
          {/* Type filter pills */}
          <div className="flex gap-2">
            {(["all","need","offer"] as const).map(t => (
              <Button key={t} size="sm" variant={typeFilter === t ? "default" : "outline"} className="rounded-full text-xs h-7" onClick={() => setTypeFilter(t)}>
                {t === "all" ? "All" : t === "need" ? "🙋 Requests" : "💼 Services"}
              </Button>
            ))}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-3">
        <p className="text-xs text-muted-foreground mb-3">{filtered.length} task{filtered.length !== 1 ? "s" : ""} found</p>
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <Card className="p-8 text-center"><p className="text-muted-foreground">No tasks found. Try adjusting your filters.</p></Card>
          ) : filtered.map(task => (
            <Card key={task.id} className="p-4 space-y-3 hover:shadow-md transition-shadow cursor-pointer" onClick={() => { setSelectedTask(task); setSelectedPackage(0); }}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge variant="secondary" className="text-xs">{TASK_CATEGORIES.find(c => c.value === task.category)?.icon} {TASK_CATEGORIES.find(c => c.value === task.category)?.label}</Badge>
                    {task.urgent && <Badge className="text-xs bg-red-500 text-white">🔴 Urgent</Badge>}
                    <Badge variant="outline" className="text-xs">{task.taskType === "need" ? "🙋 Request" : "💼 Service"}</Badge>
                  </div>
                  <h3 className="font-semibold leading-snug">{task.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-1">{task.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{task.city}, {task.country}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{task.timeframe}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{task.poster.charAt(0)}</div>
                    <span className="text-sm font-medium">{task.poster}</span>
                    {task.verified && <ShieldCheck className="h-3.5 w-3.5 text-green-500" />}
                    {LEVEL_BADGES[task.level] && <Badge variant="outline" className="text-xs">{LEVEL_BADGES[task.level]}</Badge>}
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-auto" /><span className="text-xs">{task.rating}</span>
                  </div>
                </div>
                <div className="text-right space-y-1 min-w-[64px]">
                  <p className="font-bold text-primary">${task.price}</p>
                  <p className="text-xs text-muted-foreground">{task.piPrice}π</p>
                  <Button size="sm" className="w-full text-xs mt-1">View</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      {/* Task Detail + Package Modal */}
      {selectedTask && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-end" onClick={() => setSelectedTask(null)}>
          <div className="bg-background w-full rounded-t-2xl max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-background border-b px-4 py-3 flex items-center justify-between">
              <h2 className="font-bold text-base">{selectedTask.title}</h2>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSelectedTask(null)}><X className="h-4 w-4" /></Button>
            </div>
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-2 flex-wrap">
                {selectedTask.urgent && <Badge className="bg-red-500 text-white text-xs">🔴 Urgent</Badge>}
                {LEVEL_BADGES[selectedTask.level] && <Badge variant="outline" className="text-xs">{LEVEL_BADGES[selectedTask.level]}</Badge>}
                {selectedTask.verified && <span className="flex items-center gap-1 text-xs text-green-600"><ShieldCheck className="h-3.5 w-3.5" />Verified</span>}
              </div>
              <p className="text-sm text-muted-foreground">{selectedTask.description}</p>
              <div className="flex gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{selectedTask.city}, {selectedTask.country}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{selectedTask.timeframe}</span>
              </div>
              {/* Packages */}
              <div>
                <p className="font-semibold text-sm mb-2">Choose a Package</p>
                <div className="grid grid-cols-3 gap-2">
                  {selectedTask.packages.map((pkg, i) => (
                    <button key={i} onClick={() => setSelectedPackage(i)} className={`p-3 rounded-lg border text-left transition-all ${selectedPackage === i ? "border-primary bg-primary/5" : "border-border"}`}>
                      <p className="font-semibold text-xs">{pkg.name}</p>
                      <p className="font-bold text-primary text-sm mt-1">${pkg.price}</p>
                      <p className="text-xs text-muted-foreground mt-1">{pkg.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
              {/* Escrow info */}
              <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
                <ShieldCheck className="h-4 w-4 text-green-600" />
                <p className="text-xs text-green-700">Payment held in <span className="font-semibold">escrow</span> — released only after you confirm completion.</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Link href="/messages"><Button variant="outline" className="w-full">💬 Message</Button></Link>
                <Button className="w-full">Pay {selectedTask.packages[selectedPackage].price}$ via Pi 🪙</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
      <Link href="/tasks/post">
        <button className="fixed bottom-20 right-4 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center text-2xl hover:scale-105 transition-transform z-30">+</button>
      </Link>
    </div>
  );
}
