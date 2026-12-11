"use client";

import { useState, useEffect } from "react";
import { Plus, ArrowUpRight, ArrowDownLeft, ShieldCheck, TrendingUp, RefreshCw, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/bottom-nav";
import { fetchPiRate, formatPi, formatUsd } from "@/lib/pi-pricing";

const ACTIVITY = [
  { id: 1, type: "credit", desc: "Task completed — Home Cleaning", usd: 95, pi: 118.75, date: "Today, 2:30 PM", status: "completed", escrow: false },
  { id: 2, type: "escrow_held", desc: "Escrow held — Translation Task", usd: 60, pi: 75, date: "Today, 10:00 AM", status: "in_escrow", escrow: true },
  { id: 3, type: "debit", desc: "Payment for Moving Service", usd: 130, pi: 162.5, date: "Yesterday", status: "completed", escrow: false },
  { id: 4, type: "credit", desc: "Item sold — Samsung Galaxy S23", usd: 650, pi: 812.5, date: "May 12", status: "completed", escrow: false },
  { id: 5, type: "fee", desc: "Platform fee (5%)", usd: 4.75, pi: 5.9, date: "May 12", status: "completed", escrow: false },
  { id: 6, type: "refund", desc: "Refund — Cancelled Task", usd: 80, pi: 100, date: "May 10", status: "completed", escrow: false },
];

export default function WalletPage() {
  const [piRate, setPiRate] = useState<number | null>(null);
  const [rateSource, setRateSource] = useState("");
  const [loadingRate, setLoadingRate] = useState(true);
  const [activeTab, setActiveTab] = useState<"all" | "tasks" | "trading" | "escrow">("all");

  const wallet = { balanceUsd: 745.50, escrowUsd: 60, totalEarningsUsd: 2840 };

  const loadRate = async () => {
    setLoadingRate(true);
    const r = await fetchPiRate();
    setPiRate(r.rate);
    setRateSource(r.source);
    setLoadingRate(false);
  };

  useEffect(() => { loadRate(); }, []);

  const usdToPi = (usd: number) => piRate ? usd / piRate : null;

  const typeConfig: Record<string, { icon: JSX.Element; color: string; label: string }> = {
    credit: { icon: <ArrowDownLeft className="h-5 w-5" />, color: "bg-green-100 text-green-700", label: "Received" },
    debit: { icon: <ArrowUpRight className="h-5 w-5" />, color: "bg-red-100 text-red-700", label: "Paid" },
    escrow_held: { icon: <ShieldCheck className="h-5 w-5" />, color: "bg-blue-100 text-blue-700", label: "In Escrow" },
    fee: { icon: <Info className="h-5 w-5" />, color: "bg-muted text-muted-foreground", label: "Fee" },
    refund: { icon: <ArrowDownLeft className="h-5 w-5" />, color: "bg-purple-100 text-purple-700", label: "Refunded" },
  };

  const filtered = ACTIVITY.filter(a => {
    if (activeTab === "all") return true;
    if (activeTab === "escrow") return a.escrow;
    return !a.escrow;
  });

  return (
    <div className="min-h-screen bg-background pb-24">
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 pt-6 pb-10 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">My Wallet</h1>
            <Button variant="ghost" size="sm" className="text-primary-foreground/80 gap-1" onClick={loadRate} disabled={loadingRate}>
              <RefreshCw className={`h-4 w-4 ${loadingRate ? "animate-spin" : ""}`} />
              <span className="text-xs">Refresh rate</span>
            </Button>
          </div>

          {/* Balance Card */}
          <Card className="p-5 bg-white/10 border-0 text-primary-foreground space-y-3">
            <div>
              <p className="text-sm opacity-75">Available Balance</p>
              <p className="text-4xl font-bold">{formatUsd(wallet.balanceUsd)}</p>
              {piRate && (
                <p className="text-sm opacity-75 mt-1">≈ {formatPi(wallet.balanceUsd / piRate)} at live rate</p>
              )}
            </div>

            {/* Live Pi Rate */}
            <div className="flex items-center gap-2 p-2 bg-white/10 rounded-lg text-xs">
              <div className={`w-2 h-2 rounded-full flex-shrink-0 ${loadingRate ? "bg-white/50" : "bg-green-400 animate-pulse"}`} />
              {loadingRate ? (
                <span className="opacity-75">Loading Pi rate...</span>
              ) : (
                <span>Live: <strong>1π = {piRate ? formatUsd(piRate) : "—"}</strong> · {rateSource}</span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button className="bg-white text-primary hover:bg-white/90 h-9 text-sm">
                <Plus className="h-4 w-4 mr-1" /> Add Funds
              </Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 h-9 text-sm">
                <ArrowUpRight className="h-4 w-4 mr-1" /> Withdraw
              </Button>
            </div>
          </Card>
        </div>
      </header>

      {/* Stats */}
      <section className="container mx-auto px-4 -mt-6">
        <div className="grid grid-cols-3 gap-2">
          <Card className="p-3 text-center">
            <ShieldCheck className="h-4 w-4 text-blue-500 mx-auto mb-1" />
            <p className="text-sm font-bold text-blue-600">{formatUsd(wallet.escrowUsd)}</p>
            <p className="text-xs text-muted-foreground">In Escrow</p>
            {piRate && <p className="text-xs text-muted-foreground">{formatPi(wallet.escrowUsd / piRate)}</p>}
          </Card>
          <Card className="p-3 text-center">
            <TrendingUp className="h-4 w-4 text-primary mx-auto mb-1" />
            <p className="text-sm font-bold text-primary">{formatUsd(wallet.totalEarningsUsd)}</p>
            <p className="text-xs text-muted-foreground">All-time</p>
          </Card>
          <Card className="p-3 text-center">
            <span className="text-lg block mb-1">🪙</span>
            <p className="text-sm font-bold">{piRate ? formatUsd(piRate) : "—"}</p>
            <p className="text-xs text-muted-foreground">1 Pi =</p>
          </Card>
        </div>
      </section>

      {/* Escrow info banner */}
      <section className="container mx-auto px-4 pt-4">
        <Card className="p-3 bg-blue-50 border-blue-200">
          <div className="flex items-start gap-2">
            <ShieldCheck className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-blue-800">How your balance works</p>
              <p className="text-xs text-blue-700 mt-0.5">USD value is always the source of truth. Pi amounts shown reflect the <strong>live exchange rate</strong> — they change as Pi's price changes, but your dollar balance stays the same.</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Activity Tabs */}
      <section className="container mx-auto px-4 pt-4 space-y-3">
        <div className="flex gap-1 bg-muted rounded-lg p-1">
          {(["all","tasks","trading","escrow"] as const).map(t => (
            <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all capitalize ${activeTab === t ? "bg-background shadow-sm" : "text-muted-foreground"}`}>
              {t === "escrow" ? "🔒 Escrow" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {filtered.map(a => {
            const cfg = typeConfig[a.type] || typeConfig.fee;
            const isPositive = a.type === "credit" || a.type === "refund" || a.type === "escrow_held";
            return (
              <Card key={a.id} className="p-3">
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${cfg.color}`}>
                    {cfg.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium leading-snug">{a.desc}</p>
                      <div className="text-right flex-shrink-0">
                        <p className={`font-bold text-sm ${isPositive ? "text-green-600" : "text-foreground"}`}>
                          {isPositive ? "+" : "-"}{formatUsd(a.usd)}
                        </p>
                        {piRate && (
                          <p className="text-xs text-muted-foreground">{formatPi(a.usd / piRate)}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">{a.date}</span>
                      <Badge variant={a.status === "in_escrow" ? "secondary" : "outline"} className="text-xs h-4">
                        {a.status === "in_escrow" ? "🔒 Escrow" : a.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
