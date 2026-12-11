"use client";

import { ArrowLeft, Star } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import { useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { usePiAuth } from "@/contexts/pi-auth-context";

export default function SubmitReviewPage() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ isRestricted: boolean; isBanned: boolean } | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { userData } = usePiAuth();

  const itemId = searchParams.get('itemId') || '';
  const revieweeId = searchParams.get('revieweeId') || '';

  const transaction = {
    type: "Task",
    title: "Move furniture to new apartment",
    user: "Sarah Martinez",
    avatar: "S",
    completedDate: "January 15, 2024",
  };

  const handleSubmit = async () => {
    if (rating === 0 || !userData || !itemId || !revieweeId) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/reviews/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId,
          reviewerId: userData.id,
          revieweeId,
          rating,
          comment,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || "Failed to submit review");
      // The reputation engine runs automatically server-side — no admin review step.
      setResult({ isRestricted: data.revieweeStatus.isRestricted, isBanned: data.revieweeStatus.isBanned });
      setTimeout(() => router.push("/profile"), 1500);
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
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold">Submit Review</h1>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 pb-24 space-y-6">
        {/* Transaction Info */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center text-base font-semibold text-primary">
                {transaction.avatar}
              </div>
            </Avatar>
            
            <div className="flex-1">
              <p className="font-semibold">{transaction.user}</p>
              <p className="text-sm text-muted-foreground">{transaction.type}</p>
            </div>
          </div>
          
          <div className="pt-2 border-t border-border">
            <p className="text-sm font-medium">{transaction.title}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Completed on {transaction.completedDate}
            </p>
          </div>
        </Card>

        {/* Rating */}
        <Card className="p-4 space-y-4">
          <div className="space-y-2">
            <Label>Rate your experience</Label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-10 w-10 ${
                      star <= (hoveredRating || rating)
                        ? 'fill-current text-accent'
                        : 'text-muted-foreground'
                    }`}
                  />
                </button>
              ))}
            </div>
            {rating > 0 && (
              <p className="text-sm text-muted-foreground">
                {rating === 5 && "Excellent!"}
                {rating === 4 && "Great!"}
                {rating === 3 && "Good"}
                {rating === 2 && "Fair"}
                {rating === 1 && "Poor"}
              </p>
            )}
          </div>
        </Card>

        {/* Review Text */}
        <Card className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="review">Your Review</Label>
            <Textarea 
              id="review"
              placeholder="Share your experience with this transaction..."
              rows={6}
              className="resize-none"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Be honest and specific. Your review helps build trust in the community.
            </p>
          </div>
        </Card>

        {/* Review Categories */}
        <Card className="p-4 space-y-4">
          <Label>Rate specific aspects (optional)</Label>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Communication</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 text-muted-foreground" />
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">Timeliness</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 text-muted-foreground" />
                ))}
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm">Quality</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 text-muted-foreground" />
                ))}
              </div>
            </div>
          </div>
        </Card>

        {error && <p className="text-sm text-destructive">{error}</p>}
        {result && (
          <p className="text-sm text-muted-foreground">
            {result.isBanned
              ? "This account has been automatically suspended by the reputation engine."
              : result.isRestricted
              ? "This account has been automatically restricted by the reputation engine."
              : "Thanks — reputation updated automatically."}
          </p>
        )}

        {/* Submit */}
        <div className="space-y-3">
          <Button 
            className="w-full h-12 text-base"
            disabled={rating === 0 || submitting}
            onClick={handleSubmit}
          >
            {submitting ? "Submitting..." : "Submit Review"}
          </Button>
          <Button variant="outline" className="w-full" onClick={() => router.back()}>
            Skip for Now
          </Button>
        </div>
      </main>
    </div>
  );
}
