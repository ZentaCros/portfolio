"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, ChevronsDown } from "@/components/icons";

type ExpandState = {
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  instant: boolean;
};

const ExpandContext = createContext<ExpandState | null>(null);

function useExpand(): ExpandState {
  const state = useContext(ExpandContext);
  if (!state) throw new Error("ExpandItem must be placed inside an ExpandList");
  return state;
}

/** Opens the item a shared link points at (#item-id, or #id of anything inside an item) and scrolls to it. */
function useOpenFromHash(open: (id: string) => void, setInstant: (on: boolean) => void) {
  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      const target = hash ? document.getElementById(hash) : null;
      const itemId = target?.closest<HTMLElement>("[data-expand-item]")?.dataset.expandItem;
      if (!target || !itemId) return;
      setInstant(true);
      open(itemId);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          target.scrollIntoView({ block: "start" });
          setInstant(false);
        }),
      );
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [open, setInstant]);
}

/** A list whose items start closed. One button opens or closes all of them; each item has its own button too. */
export function ExpandList({ ids, noun, children }: { ids: string[]; noun: string; children: React.ReactNode }) {
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());
  const [instant, setInstant] = useState(false);
  const allOpen = ids.every((id) => openIds.has(id));

  const toggle = useCallback((id: string) => {
    setOpenIds((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);
  const open = useCallback((id: string) => setOpenIds((previous) => new Set(previous).add(id)), []);
  useOpenFromHash(open, setInstant);

  const state = useMemo(() => ({ isOpen: (id: string) => openIds.has(id), toggle, instant }), [openIds, toggle, instant]);

  return (
    <ExpandContext.Provider value={state}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <p className="label">
          <b className="text-fg">{ids.length}</b> {noun} · open one, or all at once
        </p>
        <button
          type="button"
          className="btn btn-ghost h-11"
          aria-expanded={allOpen}
          onClick={() => setOpenIds(allOpen ? new Set() : new Set(ids))}
        >
          <ChevronsDown className={`size-4 transition-transform duration-300 ${allOpen ? "rotate-180" : ""}`} />
          {allOpen ? "Close all" : "Expand all"}
        </button>
      </div>
      <div className="mt-6 grid gap-5">{children}</div>
    </ExpandContext.Provider>
  );
}

function ToggleButton({ open, controls, label, onClick }: { open: boolean; controls: string; label: string; onClick: () => void }) {
  return (
    <button type="button" className="btn btn-toggle h-11" aria-expanded={open} aria-controls={controls} onClick={onClick}>
      {open ? "Close" : "Expand"}
      <span className="sr-only"> {label}</span>
      <ChevronDown className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
    </button>
  );
}

type ItemProps = {
  id: string;
  /** Short name read out with the button ("Expand AskDoc AI"). */
  label: string;
  summary: React.ReactNode;
  /** Links shown next to the button (code, live demo, copy link). */
  actions?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
};

export function ExpandItem({ id, label, summary, actions, className = "", children }: ItemProps) {
  const { isOpen, toggle, instant } = useExpand();
  const open = isOpen(id);
  const detailsId = `${id}-details`;
  const itemRef = useRef<HTMLElement>(null);

  // closing from the bottom of a long item: jump back to its top first, so the reader keeps their place
  const closeFromBottom = () => {
    itemRef.current?.scrollIntoView({ block: "start" });
    toggle(id);
  };

  return (
    <article
      ref={itemRef}
      id={id}
      data-expand-item={id}
      data-open={open || undefined}
      className={`scroll-mt-24 overflow-hidden rounded-[1.75rem] border transition-colors duration-300 ${
        open ? "border-line-strong" : "border-line hover:border-line-strong"
      } bg-[linear-gradient(160deg,var(--accent-soft),transparent_55%)] ${className}`}
    >
      <div className="p-5 sm:p-7">
        {summary}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ToggleButton open={open} controls={detailsId} label={label} onClick={() => toggle(id)} />
          {actions}
        </div>
      </div>

      <div id={detailsId} className="expand-body" data-instant={instant || undefined} inert={!open}>
        <div>
          <div className="border-t border-line px-5 pb-6 pt-8 sm:px-7 sm:pb-8">
            {children}
            <div className="mt-10 flex justify-end">
              <button type="button" className="btn btn-toggle h-11" aria-expanded={open} aria-controls={detailsId} onClick={closeFromBottom}>
                Close
                <span className="sr-only"> {label}</span>
                <ChevronDown className="size-4 rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
