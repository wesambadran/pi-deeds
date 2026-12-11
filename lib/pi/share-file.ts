"use client";

/**
 * ============================================================
 * PI FILE & VIDEO SHARING (Pi.shareFile)
 * ============================================================
 * Wraps the native Pi SDK file/video sharing capability so
 * users can attach receipts, item photos, or dispute evidence
 * videos directly from their device without the platform
 * having to store or serve that media from its own servers.
 * Used by: Task evidence attachments, Marketplace item photos,
 * and Dispute evidence submission.
 */

declare global {
  interface Window {
    Pi?: any;
  }
}

export interface SharedFileResult {
  /** Reference returned by the Pi SDK (URI/handle) that can be stored and
   *  later resolved back to the file by the Pi Browser — no binary is
   *  uploaded to Deeds' own servers. */
  reference: string;
  fileName?: string;
  mimeType?: string;
}

export type ShareFileContext = "dispute_evidence" | "task_evidence" | "marketplace_photo";

function isPiShareAvailable(): boolean {
  try {
    return typeof window !== "undefined" && typeof window.Pi?.shareFile === "function";
  } catch {
    return false;
  }
}

/**
 * Opens the native Pi file/video picker & share flow.
 * Returns null if the Pi.shareFile capability is unavailable
 * (e.g. running outside the Pi Browser during development) —
 * callers should fall back to a disabled/hidden control in that case.
 */
export async function shareFileViaPi(context: ShareFileContext): Promise<SharedFileResult | null> {
  if (!isPiShareAvailable()) {
    console.warn("Pi.shareFile is not available in this environment.");
    return null;
  }

  const accept = context === "dispute_evidence" ? ["image/*", "video/*"] : ["image/*"];

  const result = await window.Pi.shareFile({ accept, context });

  if (!result || !result.reference) return null;

  return {
    reference: result.reference,
    fileName: result.fileName,
    mimeType: result.mimeType,
  };
}
