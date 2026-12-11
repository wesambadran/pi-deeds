"use client";

import { ArrowLeft } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { TRADING_CATEGORIES, buildListingTitle } from "@/lib/data";
import { CascadingCategorySelect } from "@/components/cascading-category-select";
import { ComplianceCheckbox } from "@/components/compliance-checkbox";
import { PiShareEvidenceButton } from "@/components/pi-share-evidence-button";
import { usePiAuth } from "@/contexts/pi-auth-context";

export default function SellItemPage() {
  const router = useRouter();
  const { userData } = usePiAuth();
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [description, setDescription] = useState("");
  const [condition, setCondition] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [evidenceFileRefs, setEvidenceFileRefs] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const previewTitle = buildListingTitle(TRADING_CATEGORIES, category, subcategory);
  const canSubmit = Boolean(category && subcategory && description && price && agreedToTerms);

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
          section: "marketplace",
          category,
          subcategory,
          description: `${description}${condition ? ` | Condition: ${condition}` : ""}${location ? ` | Location: ${location}` : ""}`,
          priceUSD: Number(price),
          userId: userData.id,
          agreedToTerms,
          evidenceFileRefs,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Failed to list item");
      router.push("/marketplace");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Sell an Item</h1>
        </div>
      </header>

      {/* Form */}
      <main className="container mx-auto px-4 py-6 pb-24">
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Photos via native Pi sharing */}
          <Card className="p-4 space-y-3">
            <Label>Photos</Label>
            <PiShareEvidenceButton context="marketplace_photo" label="Share photos via Pi" onFilesChange={setEvidenceFileRefs} />
            <p className="text-xs text-muted-foreground">
              Photos are shared directly from your device via the Pi Network — nothing is uploaded to Deeds' servers.
            </p>
          </Card>

          {/* Category (replaces free-text title) */}
          <Card className="p-4 space-y-4">
            <CascadingCategorySelect
              categories={TRADING_CATEGORIES}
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
                placeholder="Describe your item, including condition, features, etc."
                rows={4}
                className="resize-none"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition">Condition</Label>
              <select
                id="condition"
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
              >
                <option value="">Select condition</option>
                <option value="new">New</option>
                <option value="like-new">Like New</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
              </select>
            </div>
          </Card>

          {/* Pricing */}
          <Card className="p-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                id="price"
                type="number"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                A 5% platform fee will be applied to transactions. Pi amount is calculated automatically at checkout.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="negotiable" className="rounded" />
              <Label htmlFor="negotiable" className="text-sm font-normal cursor-pointer">
                Price is negotiable
              </Label>
            </div>
          </Card>

          {/* Location */}
          <Card className="p-4 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="City or neighborhood"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Delivery Options</Label>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="pickup" className="rounded" />
                  <Label htmlFor="pickup" className="text-sm font-normal cursor-pointer">
                    Local pickup available
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="shipping" className="rounded" />
                  <Label htmlFor="shipping" className="text-sm font-normal cursor-pointer">
                    Can ship nationwide
                  </Label>
                </div>
              </div>
            </div>
          </Card>

          {/* Mandatory compliance checkbox */}
          <Card className="p-4">
            <ComplianceCheckbox checked={agreedToTerms} onChange={setAgreedToTerms} />
          </Card>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <div className="space-y-3">
            <Button type="submit" className="w-full h-12 text-base" disabled={!canSubmit || submitting}>
              {submitting ? "Listing..." : "List Item"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
