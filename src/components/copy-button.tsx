"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

type Props = {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
  /** show the value itself as the button text */
  showValue?: boolean;
  /** custom content; the copy icon then goes at the end */
  children?: React.ReactNode;
};

export function CopyButton({ value, label, copiedLabel = "Copied", className = "", showValue = false, children }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // older browsers: select-and-copy fallback
      const t = document.createElement("textarea");
      t.value = value;
      t.setAttribute("readonly", "");
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  const icon = copied ? <CheckIcon className="size-4 shrink-0 text-accent-ink" /> : <CopyIcon className="size-4 shrink-0" />;

  return (
    <button type="button" onClick={copy} className={className} title={`Copy ${value}`}>
      {children ? (
        <>
          {children}
          <span className="ml-auto text-muted">{icon}</span>
        </>
      ) : (
        <>
          {icon}
          <span>{copied ? copiedLabel : showValue ? value : label}</span>
        </>
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `${value} copied to clipboard` : ""}
      </span>
    </button>
  );
}
