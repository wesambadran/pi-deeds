"use client";

import { useState } from 'react';
import { Search, Filter, MapPin, Star, ChevronDown, ShieldCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { BottomNav } from "@/components/bottom-nav";
import { COUNTRIES_CITIES, TRADING_CATEGORIES } from "@/lib/data";

const SAMPLE_ITEMS = [
  { id: 1, name: "Samsung Galaxy S23 - 256GB", price: 650, piPrice: 2600, condition: "Like New", country: "Egypt", city: "Cairo", seller: "Khaled R.", rating: 4.9, category: "electronics_home_appliances", featured: true },
  { id: 2, name: "Handmade Moroccan Carpet", price: 280, piPrice: 1120, condition: "New", country: "Morocco", city: "Marrakech", seller: "Amira B.", rating: 5.0, category: "furniture_home_goods", featured: false },
  { id: 3, name: "Trek Mountain Bike", price: 320, piPrice: 1280, condition: "Good", country: "UAE", city: "Dubai", seller: "Hassan M.", rating: 4.7, category: "sports_fitness_equipment", featured: false },
  { id: 4, name: "Wooden Kitchenware Set", price: 90, piPrice: 360, condition: "New", country: "Saudi Arabia", city: "Riyadh", seller: "Nora S.", rating: 5.0, category: "furniture_home_goods", featured: true },
  { id: 5, name: "Leather Office Chair", price: 180, piPrice: 720, condition: "Excellent", country: "Jordan", city: "Amman", seller: "Tariq H.", rating: 4.8, category: "furniture_home_goods", featured: false },
  { id: 6, name: "Canon DSLR Camera Kit", price: 580, piPrice: 2320, condition: "Like New", country: "Kuwait", city: "Kuwait City", seller: "Layla K.", rating: 4.9, category: "electronics_home_appliances", featured: false },
];

export default function MarketplacePage() {
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const cities = selectedCountry ? COUNTRIES_CITIES[selectedCountry] || [] : [];

  const filtered = SAMPLE_ITEMS.filter(item => {
    if (selectedCountry && item.country !== selectedCountry) return false;
    if (selectedCity && item.city !== selectedCity) return false;
    if (selectedCategory && item.category !== selectedCategory) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const activeFilters = [selectedCountry, selectedCity, selectedCategory].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Marketplace</h1>
            <Button variant="outline" size="sm" className="gap-2" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="h-4 w-4" />
              Filter
              {activeFilters > 0 && (
                <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs">{activeFilters}</Badge>
              )}
            </Button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search items..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {showFilters && (
            <div className="space-y-3 pt-1 pb-2 border-t border-border">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Country</label>
                <div className="relative">
                  <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm appearance-none pr-8" value={selectedCountry} onChange={e => { setSelectedCountry(e.target.value); setSelectedCity(""); }}>
                    <option value="">All Countries</option>
                    {Object.keys(COUNTRIES_CITIES).map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {selectedCountry && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">City</label>
                  <div className="relative">
                    <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm appearance-none pr-8" value={selectedCity} onChange={e => setSelectedCity(e.target.value)}>
                      <option value="">All Cities</option>
                      {cities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Category</label>
                <div className="relative">
                  <select className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm appearance-none pr-8" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
                    <option value="">All Categories</option>
                    {TRADING_CATEGORIES.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              {activeFilters > 0 && (
                <Button variant="ghost" size="sm" className="text-destructive" onClick={() => { setSelectedCountry(""); setSelectedCity(""); setSelectedCategory(""); }}>
                  Clear all filters
                </Button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Halal Notice */}
      <div className="bg-green-50 dark:bg-green-950/30 border-b border-green-200 dark:border-green-900">
        <div className="container mx-auto px-4 py-2 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-green-600 flex-shrink-0" />
          <p className="text-xs text-green-700 dark:text-green-400">
            <span className="font-semibold">Halal Marketplace:</span> All listings must comply with Islamic principles. Alcohol, pork products, and other haram items are strictly prohibited.
          </p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-4">
        <p className="text-sm text-muted-foreground mb-3">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>
        <div className="grid grid-cols-2 gap-3">
          {filtered.length === 0 ? (
            <Card className="col-span-2 p-8 text-center">
              <p className="text-muted-foreground">No items found. Try adjusting your filters.</p>
            </Card>
          ) : filtered.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
              <div className="aspect-square bg-muted relative">
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  {TRADING_CATEGORIES.find(c => c.value === item.category)?.icon || '📦'}
                </div>
                {item.featured && (
                  <Badge className="absolute top-2 right-2 text-xs bg-amber-500 text-white">⭐ Featured</Badge>
                )}
              </div>
              <div className="p-3 space-y-2">
                <h3 className="font-semibold text-sm leading-snug line-clamp-2">{item.name}</h3>
                <Badge variant="outline" className="text-xs">{item.condition}</Badge>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-primary">${item.price}</p>
                    <p className="text-xs text-muted-foreground">{item.piPrice} π</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  <span className="truncate">{item.city}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
                    {item.seller.charAt(0)}
                  </div>
                  <span className="truncate">{item.seller}</span>
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400 ml-auto" />
                  <span>{item.rating}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
