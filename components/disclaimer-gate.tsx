"use client";

import { type ReactNode, useEffect, useState } from "react";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  DISCLAIMER_SECTIONS,
  DISCLAIMER_TITLE,
  DISCLAIMER_VERSION,
} from "@/lib/legal/disclaimer";
import {
  getDisclaimerConsent,
  setDisclaimerConsent,
} from "@/lib/pi/local-storage";

/**
 * Mandatory First-Login Terms of Service & Disclaimer gate.
 * Consent is persisted on-device via Pi Browser Local Storage
 * Support (falls back to localStorage outside the Pi Browser).
 * The gate re-appears whenever DISCLAIMER_VERSION is bumped.
 */
export function DisclaimerGate({ children }: { children: ReactNode }) {
  const [checked, setChecked] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [confirmChecked, setConfirmChecked] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const consent = await getDisclaimerConsent();
      if (!mounted) return;
      setAccepted(Boolean(consent?.accepted && consent.version === DISCLAIMER_VERSION));
      setChecked(true);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleAccept = async () => {
    await setDisclaimerConsent(DISCLAIMER_VERSION);
    setAccepted(true);
  };

  if (!checked) return null; // avoid flash while reading device storage

  if (accepted) return <>{children}</>;

  return (
    <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur flex items-center justify-center p-4">
      <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-5">
        <div className="flex items-center gap-3">
          <ShieldAlert className="h-6 w-6 text-primary shrink-0" />
          <h1 className="text-lg font-bold">{DISCLAIMER_TITLE}</h1>
        </div>

        <div className="space-y-4">
          {DISCLAIMER_SECTIONS.map((section) => (
            <div key={section.heading} className="space-y-1">
              <p className="text-sm font-semibold">{section.heading}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-2 pt-2 border-t border-border">
          <input
            type="checkbox"
            id="disclaimer-confirm"
            className="mt-1 rounded"
            checked={confirmChecked}
            onChange={(e) => setConfirmChecked(e.target.checked)}
          />
          <label htmlFor="disclaimer-confirm" className="text-sm cursor-pointer">
            I have read and understand that Deeds is a neutral technical platform only,
            and I accept sole responsibility for my own listings and transactions.
          </label>
        </div>

        <Button className="w-full h-12" disabled={!confirmChecked} onClick={handleAccept}>
          I Understand & Agree
        </Button>
      </Card>
    </div>
  );
}
