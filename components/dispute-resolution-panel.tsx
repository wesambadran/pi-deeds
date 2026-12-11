"use client";

import { useState } from "react";
import { AlertTriangle, Lock, ShieldCheck, Gavel, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PiShareEvidenceButton } from "@/components/pi-share-evidence-button";
import { usePiAuth } from "@/contexts/pi-auth-context";

type Phase = "idle" | "escrow" | "dispute_form" | "disputed" | "resolved" | "completed";

interface DisputeResolutionPanelProps {
  itemId: string;
  counterpartyId: string;
  /** Whether the current user is the buyer/requester side of the transaction. */
  isBuyer: boolean;
}

/**
 * Drop-in panel showing the fully automated Deeds transaction lifecycle:
 * accept -> escrow lock -> mutual confirmation OR dispute -> decentralized
 * jury vote -> automatic fund release. No manual admin step exists anywhere
 * in this flow; every transition below is a direct call to the automated
 * backend (escrow, jury selection, jury voting, resolution).
 */
export function DisputeResolutionPanel({ itemId, counterpartyId, isBuyer }: DisputeResolutionPanelProps) {
  const { userData } = usePiAuth();
  const [phase, setPhase] = useState<Phase>("idle");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selfConfirmed, setSelfConfirmed] = useState(false);
  const [counterpartyConfirmed, setCounterpartyConfirmed] = useState(false);
  const [evidenceFileRefs, setEvidenceFileRefs] = useState<string[]>([]);
  const [disputeNote, setDisputeNote] = useState("");
  const [jurors, setJurors] = useState<{ id: string; username: string; jurorWeight: number }[]>([]);
  const [disputeId, setDisputeId] = useState<string | null>(null);

  const call = async (url: string, body: any) => {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!data.success) throw new Error(data.error || "Request failed");
    return data;
  };

  const handleAcceptAndLockEscrow = async () => {
    setBusy(true);
    setError(null);
    try {
      await call("/api/escrow/lock", { itemId });
      setPhase("escrow");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmCompletion = async () => {
    setBusy(true);
    setError(null);
    setSelfConfirmed(true);
    try {
      // In production the counterparty's confirmation comes from their own
      // client action; both flags are required before the API will release
      // funds — Deeds never approves the release itself.
      await call("/api/escrow/release", {
        itemId,
        buyerConfirmed: isBuyer ? true : counterpartyConfirmed,
        sellerConfirmed: isBuyer ? counterpartyConfirmed : true,
      });
      setPhase("completed");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleSubmitDispute = async () => {
    if (!userData) return;
    setBusy(true);
    setError(null);
    try {
      const data = await call("/api/disputes/create", {
        itemId,
        buyerId: isBuyer ? userData.id : counterpartyId,
        sellerId: isBuyer ? counterpartyId : userData.id,
        evidenceFileRefs,
      });
      setJurors(data.jurors);
      setDisputeId(data.dispute.id);
      setPhase("disputed");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleJurorVote = async (jurorId: string, vote: "BUYER" | "SELLER") => {
    if (!disputeId) return;
    setBusy(true);
    setError(null);
    try {
      const data = await call("/api/disputes/vote", { disputeId, jurorId, vote });
      if (data.dispute.resolved) setPhase("resolved");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-5 w-5 text-primary" />
        <h3 className="font-semibold">Automated Escrow & Dispute Resolution</h3>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">
        Deeds is a neutral technical platform only. Funds are held and released by an automated smart contract;
        disputes are settled by a randomized, staking-weighted jury of peers — never by a Deeds administrator.
      </p>

      {error && (
        <p className="text-sm text-destructive flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" /> {error}
        </p>
      )}

      {phase === "idle" && (
        <Button className="w-full" disabled={busy} onClick={handleAcceptAndLockEscrow}>
          <Lock className="h-4 w-4 mr-2" />
          {busy ? "Locking escrow..." : "Accept & Lock Funds in Escrow"}
        </Button>
      )}

      {phase === "escrow" && (
        <div className="space-y-3">
          <div className="rounded-md bg-muted px-3 py-2 text-sm">Funds are locked in automated escrow.</div>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" disabled={busy} onClick={() => setCounterpartyConfirmed(true)}>
              Simulate counterparty confirms
            </Button>
            <Button disabled={busy} onClick={handleConfirmCompletion}>
              <CheckCircle2 className="h-4 w-4 mr-2" /> Confirm Completion
            </Button>
          </div>
          <Button variant="destructive" className="w-full" disabled={busy} onClick={() => setPhase("dispute_form")}>
            <AlertTriangle className="h-4 w-4 mr-2" /> Raise a Dispute
          </Button>
        </div>
      )}

      {phase === "dispute_form" && (
        <div className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="dispute-note">What went wrong?</Label>
            <Textarea
              id="dispute-note"
              rows={3}
              className="resize-none"
              value={disputeNote}
              onChange={(e) => setDisputeNote(e.target.value)}
              placeholder="Describe the issue for the jury..."
            />
          </div>
          <PiShareEvidenceButton
            context="dispute_evidence"
            label="Attach evidence photo/video via Pi"
            onFilesChange={setEvidenceFileRefs}
          />
          <Button className="w-full" variant="destructive" disabled={busy} onClick={handleSubmitDispute}>
            {busy ? "Submitting..." : "Submit Dispute to Automated Jury"}
          </Button>
        </div>
      )}

      {(phase === "disputed" || phase === "resolved") && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Gavel className="h-4 w-4" /> {jurors.length} jurors randomly assigned (staking-weighted)
          </div>
          <ul className="space-y-2">
            {jurors.map((j) => (
              <li key={j.id} className="flex items-center justify-between rounded-md border border-border p-2 text-sm">
                <span>{j.username} <span className="text-xs text-muted-foreground">(weight {j.jurorWeight})</span></span>
                {phase === "disputed" && (
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" disabled={busy} onClick={() => handleJurorVote(j.id, "BUYER")}>
                      Vote Buyer
                    </Button>
                    <Button size="sm" variant="outline" disabled={busy} onClick={() => handleJurorVote(j.id, "SELLER")}>
                      Vote Seller
                    </Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {phase === "resolved" && (
            <div className="rounded-md bg-muted px-3 py-2 text-sm">
              Verdict reached — escrowed funds were released automatically based on the jury's weighted vote.
            </div>
          )}
        </div>
      )}

      {phase === "completed" && (
        <div className="rounded-md bg-muted px-3 py-2 text-sm flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-primary" /> Transaction complete — escrow released automatically.
        </div>
      )}
    </Card>
  );
}
