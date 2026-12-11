"use client";

import { useState } from 'react';
import { ArrowLeft, MapPin, DollarSign, Calendar } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from 'next/navigation';
import { COUNTRIES_CITIES, TASK_CATEGORIES, buildListingTitle } from "@/lib/data";
import { CascadingCategorySelect } from "@/components/cascading-category-select";
import { ComplianceCheckbox } from "@/components/compliance-checkbox";
import { PiShareEvidenceButton } from "@/components/pi-share-evidence-button";
import { usePiAuth } from "@/contexts/pi-auth-context";

export default function PostTaskPage() {
  const router = useRouter();
  const { userData } = usePiAuth();
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [taskType, setTaskType] = useState<"offer" | "need">("need");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [description, setDescription] = useState("");
  const [budgetUsd, setBudgetUsd] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [evidenceFileRefs, setEvidenceFileRefs] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cities = selectedCountry ? COUNTRIES_CITIES[selectedCountry] || [] : [];
  const previewTitle = buildListingTitle(TASK_CATEGORIES, category, subcategory);
  const canSubmit = Boolean(category && subcategory && description && budgetUsd && agreedToTerms);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || !userData) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/items/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "tasks",
          category,
          subcategory,
          description,
          priceUSD: Number(budgetUsd),
          userId: userData.id,
          agreedToTerms,
          evidenceFileRefs,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Failed to post task");
      router.push("/tasks");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Post a Task</h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 pb-24">
        <form className="space-y-6" onSubmit={handleSubmit}>

          {/* I need / I offer toggle */}
          <Card className="p-4 space-y-3">
            <Label>I want to...</Label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={taskType === "need" ? "default" : "outline"}
                className="h-12"
                onClick={() => setTaskType("need")}
              >
                🙋 Request Help
              </Button>
              <Button
                type="button"
                variant={taskType === "offer" ? "default" : "outline"}
                className="h-12"
                onClick={() => setTaskType("offer")}
              >
                💼 Offer a Service
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              {taskType === "need" ? "You need someone to do a task for you." : "You are offering your skills/service to others."}
            </p>
          </Card>

          {/* Category (replaces free-text title) */}
          <Card className="p-4 space-y-4">
            <CascadingCategorySelect
              categories={TASK_CATEGORIES}
              category={category}
              subcategory={subcategory}
              onCategoryChange={setCategory}
              onSubcategoryChange={setSubcategory}
            />
            {previewTitle && (
              <div className="rounded-md bg-muted px-3 py-2 text-sm font-medium">
                Listing title: {previewTitle}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Provide full details about what's needed..."
                rows={4}
                className="resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </Card>

          {/* Location */}
          <Card className="p-4 space-y-4">
            <div className="space-y-2">
              <Label>Country</Label>
              <select
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={selectedCountry}
                onChange={e => { setSelectedCountry(e.target.value); setSelectedCity(""); }}
              >
                <option value="">Select country</option>
                {Object.keys(COUNTRIES_CITIES).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {selectedCountry && (
              <div className="space-y-2">
                <Label>City</Label>
                <select
                  className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={selectedCity}
                  onChange={e => setSelectedCity(e.target.value)}
                >
                  <option value="">Select city</option>
                  {cities.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            )}
          </Card>

          {/* Budget & Timing */}
          <Card className="p-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="budget">Budget (USD)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="budget"
                  type="number"
                  placeholder="USD"
                  className="pl-10"
                  value={budgetUsd}
                  onChange={(e) => setBudgetUsd(e.target.value)}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                Pi amount is calculated automatically at checkout using the live Pi rate. A 5% platform fee applies to all transactions.
                Tasks $200+ require a minimum effective Pi stake to post.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeframe">Timeframe</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input id="timeframe" placeholder="e.g., This weekend, Next week, Flexible" className="pl-10" />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="urgent" className="rounded" />
              <Label htmlFor="urgent" className="text-sm font-normal cursor-pointer">🔴 Mark as urgent</Label>
            </div>
          </Card>

          {/* Evidence / reference photos via native Pi sharing */}
          <Card className="p-4 space-y-3">
            <Label>Reference photos or video (optional)</Label>
            <PiShareEvidenceButton context="task_evidence" label="Share photo/video via Pi" onFilesChange={setEvidenceFileRefs} />
          </Card>

          {/* Mandatory compliance checkbox */}
          <Card className="p-4">
            <ComplianceCheckbox checked={agreedToTerms} onChange={setAgreedToTerms} />
          </Card>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="space-y-3">
            <Button type="submit" className="w-full h-12 text-base" disabled={!canSubmit || submitting}>
              {submitting ? "Posting..." : "Post Task"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
