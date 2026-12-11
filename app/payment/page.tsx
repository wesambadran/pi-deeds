"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Lock, ShieldCheck, RefreshCw, AlertTriangle, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { fetchPiRate, calculatePriceBreakdown, formatPi, formatUsd, type PriceBreakdown } from "@/lib/pi-pricing";

// In real app these come from route params/state
const MOCK_TRANSACTION = {
  type: "Task" as const,
  title: "Home deep cleaning before Eid",
  provider: "Sara A.",
  avatar: "S",
  category: "cleaning",
  usdAmount: 100,
  packageName: "Standard Package",
  verified: true,
};

type PaymentStep = "review" | "processing" | "success" | "failed";

export default function PaymentPage() {
  const router = useRouter();
  const [breakdown, setBreakdown] = useState<PriceBreakdown | null>(null);
  const [rateSource, setRateSource] = useState("");
  const [loading, setLoading] = useState(true);
  const [rateStale, setRateStale] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 min in seconds
  const [step, setStep] = useState<PaymentStep>("review");
  const [agreed, setAgreed] = useState(false);

  const loadRate = async () => {
    setLoading(true);
    const rateResult = await fetchPiRate();
    const calc = calculatePriceBreakdown(MOCK_TRANSACTION.usdAmount, rateResult.rate);
    setBreakdown(calc);
    setRateSource(rateResult.source);
    setRateStale(rateResult.stale);
    setTimeLeft(600);
    setLoading(false);
  };

  useEffect(() => { loadRate(); }, []);

  // Countdown timer — rate expires in 10 min
  useEffect(() => {
    if (!breakdown || step !== "review") return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { loadRate(); return 600; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [breakdown, step]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const isExpiringSoon = timeLeft < 60;

  const handlePay = async () => {
    if (!agreed || !breakdown) return;
    setStep("processing");
    // Simulate Pi Network payment (real integration uses window.Pi.createPayment)
    await new Promise(r => setTimeout(r, 2500));
    setStep("success");
  };

  if (step === "processing") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 p-8">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
          <span className="text-4xl">🪙</span>
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold">Processing Payment</h2>
          <p className="text-muted-foreground text-sm">Sending {breakdown ? formatPi(breakdown.totalPi) : ""} via Pi Network...</p>
          <p className="text-xs text-muted-foreground">Please don't close this screen</p>
        </div>
        <div className="flex gap-1">
          {[0,1,2].map(i => <div key={i} className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{animationDelay:`${i*0.15}s`}} />)}
        </div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 p-8">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold text-green-700">Payment Successful!</h2>
          <p className="text-muted-foreground text-sm">Your funds are now held in escrow and will be released to {MOCK_TRANSACTION.provider} once you confirm completion.</p>
        </div>
        <Card className="w-full p-4 bg-green-50 border-green-200 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Amount paid</span>
            <span className="font-bold">{breakdown ? formatPi(breakdown.totalPi) : ""}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">USD value locked</span>
            <span className="font-semibold">{breakdown ? formatUsd(breakdown.totalUsd) : ""}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Pi rate at payment</span>
            <span className="font-semibold">{breakdown ? `1π = ${formatUsd(breakdown.piRate)}` : ""}</span>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-green-200">
            <ShieldCheck className="h-4 w-4 text-green-600" />
            <span className="text-xs text-green-700">Escrow protected — funds release only on your confirmation</span>
          </div>
        </Card>
        <div className="w-full space-y-3">
          <Button className="w-full" onClick={() => router.push("/messages")}>💬 Message {MOCK_TRANSACTION.provider}</Button>
          <Button variant="outline" className="w-full" onClick={() => router.push("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 h-14 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-lg font-bold">Checkout</h1>
          {breakdown && (
            <div className={`ml-auto flex items-center gap-1.5 text-xs px-2 py-1 rounded-full border ${isExpiringSoon ? "border-red-300 bg-red-50 text-red-600" : "border-border text-muted-foreground"}`}>
              <Clock className="h-3 w-3" />
              Rate valid: {formatTime(timeLeft)}
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-4 pb-28 space-y-4">

        {/* Transaction summary */}
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">{MOCK_TRANSACTION.avatar}</div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5">
                <p className="font-semibold">{MOCK_TRANSACTION.provider}</p>
                {MOCK_TRANSACTION.verified && <ShieldCheck className="h-3.5 w-3.5 text-green-500" />}
              </div>
              <Badge variant="secondary" className="text-xs mt-0.5">{MOCK_TRANSACTION.type}</Badge>
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-border space-y-1">
            <p className="font-medium text-sm">{MOCK_TRANSACTION.title}</p>
            <p className="text-xs text-muted-foreground">{MOCK_TRANSACTION.packageName}</p>
          </div>
        </Card>

        {/* Live Pi Price Breakdown — the core feature */}
        <Card className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Payment Breakdown</h3>
            <Button variant="ghost" size="sm" className="h-7 text-xs gap-1" onClick={loadRate} disabled={loading}>
              <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
              Refresh rate
            </Button>
          </div>

          {loading || !breakdown ? (
            <div className="space-y-2 animate-pulse">
              {[1,2,3,4].map(i => <div key={i} className="h-5 bg-muted rounded" />)}
            </div>
          ) : (
            <div className="space-y-2.5">
              {/* Live rate banner */}
              <div className={`flex items-center gap-2 p-2 rounded-lg text-xs ${rateStale ? "bg-amber-50 border border-amber-200" : "bg-blue-50 border border-blue-200"}`}>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${rateStale ? "bg-amber-400" : "bg-green-500 animate-pulse"}`} />
                <span className={rateStale ? "text-amber-700" : "text-blue-700"}>
                  Live Pi rate: <strong>1π = {formatUsd(breakdown.piRate)}</strong> · Source: {rateSource}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service amount (USD)</span>
                  <span className="font-medium">{formatUsd(breakdown.usdAmount)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground pl-3">
                  <span>= in Pi at current rate</span>
                  <span>{formatPi(breakdown.piAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Platform fee (5%)</span>
                  <span className="font-medium">{formatUsd(breakdown.platformFeeUsd)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground pl-3">
                  <span>= in Pi</span>
                  <span>{formatPi(breakdown.platformFeePi)}</span>
                </div>
                <div className="pt-2 border-t flex justify-between">
                  <span className="font-bold">Total (USD)</span>
                  <span className="font-bold text-lg">{formatUsd(breakdown.totalUsd)}</span>
                </div>
                <div className="flex justify-between bg-primary/5 rounded-lg p-2.5 -mx-1">
                  <span className="font-bold text-primary flex items-center gap-1">🪙 You pay in Pi</span>
                  <span className="font-bold text-primary text-lg">{formatPi(breakdown.totalPi)}</span>
                </div>
              </div>

              {/* Rate lock notice */}
              <div className="flex items-start gap-2 p-2.5 bg-muted/50 rounded-lg">
                <Lock className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  The Pi amount is calculated at <strong>today's rate</strong>. Even if Pi's price changes tomorrow, the USD value of your transaction is locked — you always pay exactly <strong>{formatUsd(breakdown.totalUsd)}</strong> worth of Pi.
                </p>
              </div>

              {isExpiringSoon && (
                <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg border border-red-200">
                  <AlertTriangle className="h-4 w-4 text-red-500 flex-shrink-0" />
                  <p className="text-xs text-red-600">Rate expiring soon — will auto-refresh</p>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Escrow explanation */}
        <Card className="p-4 space-y-3 bg-green-50 border-green-200">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-green-600" />
            <p className="font-semibold text-sm text-green-800">Your money is safe — Escrow Protection</p>
          </div>
          <div className="space-y-1.5 text-xs text-green-700">
            <p>① Your Pi is held by the platform — not sent directly to seller</p>
            <p>② Work gets done → you confirm completion → Pi released to seller</p>
            <p>③ Not satisfied? Open a dispute — we mediate within 48 hours</p>
            <p>④ USD value is locked at payment time — Pi rate changes don't affect you</p>
          </div>
        </Card>

        {/* Cancellation policy */}
        <Card className="p-4 space-y-2">
          <p className="font-semibold text-sm">Cancellation Policy</p>
          <div className="space-y-1.5 text-xs text-muted-foreground">
            <div className="flex justify-between"><span>Cancel &gt;24h before task</span><span className="text-green-600 font-medium">Free</span></div>
            <div className="flex justify-between"><span>Cancel 4–24h before task</span><span className="text-amber-600 font-medium">15% fee</span></div>
            <div className="flex justify-between"><span>Cancel 1–4h before task</span><span className="text-orange-600 font-medium">30% fee</span></div>
            <div className="flex justify-between"><span>Cancel &lt;1h / no-show</span><span className="text-red-600 font-medium">50% fee</span></div>
          </div>
        </Card>

        {/* Agreement */}
        <div className="flex items-start gap-3">
          <button onClick={() => setAgreed(!agreed)} className={`w-5 h-5 rounded border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-colors ${agreed ? "bg-primary border-primary" : "border-muted-foreground"}`}>
            {agreed && <span className="text-white text-xs">✓</span>}
          </button>
          <p className="text-xs text-muted-foreground leading-relaxed">
            I agree to the <span className="text-primary underline">Terms of Service</span>, escrow policy, and cancellation policy. I understand that the Pi amount is calculated at today's rate and USD value is locked at payment.
          </p>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border p-4">
        <Button className="w-full h-12 text-base gap-2" disabled={!agreed || loading || !breakdown} onClick={handlePay}>
          🪙 Pay {breakdown ? formatPi(breakdown.totalPi) : "..."} via Pi Network
        </Button>
        <p className="text-center text-xs text-muted-foreground mt-2 flex items-center justify-center gap-1">
          <Lock className="h-3 w-3" /> Secured escrow · {breakdown ? formatUsd(breakdown.totalUsd) : ""} USD value guaranteed
        </p>
      </div>
    </div>
  );
}
