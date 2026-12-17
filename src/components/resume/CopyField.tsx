"use client";

import { Copy } from "lucide-react";

import CopyIcon from "@/components/ui/CopyIcon";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";

interface CopyFieldProps {
  value: string;
}

export default function CopyField({ value }: CopyFieldProps) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <span className="group flex items-center gap-1.5">
      <span>{value}</span>
      <button
        type="button"
        onClick={() => copy(value)}
        title={copied ? "Copied!" : "Copy"}
        className="-m-2 p-2 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100"
      >
        <CopyIcon copied={copied} size={12}>
          <Copy size={12} />
        </CopyIcon>
      </button>
    </span>
  );
}
