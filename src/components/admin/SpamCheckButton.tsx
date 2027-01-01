"use client";

import { useFormStatus } from "react-dom";
import { secondaryButtonClass } from "@/components/admin/styles";

/** Submit button for the AI spam check, which can take up to a minute or so. */
export default function SpamCheckButton({ count }: { count: number }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${secondaryButtonClass} disabled:opacity-60`}>
      {pending ? "Checking…" : `Check ${count} ${count === 1 ? "lead" : "leads"} for spam`}
    </button>
  );
}
