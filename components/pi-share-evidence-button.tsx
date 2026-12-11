"use client";

import { useState } from "react";
import { Paperclip, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { shareFileViaPi, type ShareFileContext } from "@/lib/pi/share-file";

interface PiShareEvidenceButtonProps {
  context: ShareFileContext;
  label?: string;
  onFilesChange: (refs: string[]) => void;
}

/**
 * Lets a user attach photo/video evidence via the native Pi.shareFile
 * capability — no binaries are ever uploaded to Deeds' own servers,
 * only lightweight file references are stored.
 */
export function PiShareEvidenceButton({ context, label = "Attach via Pi", onFilesChange }: PiShareEvidenceButtonProps) {
  const [refs, setRefs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  const handleAttach = async () => {
    setBusy(true);
    try {
      const result = await shareFileViaPi(context);
      if (result) {
        const next = [...refs, result.reference];
        setRefs(next);
        onFilesChange(next);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-2">
      <Button type="button" variant="outline" className="w-full h-12 border-dashed" onClick={handleAttach} disabled={busy}>
        <Paperclip className="h-4 w-4 mr-2" />
        {busy ? "Opening Pi share..." : label}
      </Button>
      {refs.length > 0 && (
        <ul className="space-y-1">
          {refs.map((r) => (
            <li key={r} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Check className="h-3 w-3 text-primary" /> {r}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
