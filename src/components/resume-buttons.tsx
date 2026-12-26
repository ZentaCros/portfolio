import { FileIcon } from "@/components/icons";
import { site } from "@/data/site";

const HEIGHT = { sm: "h-9 text-sm", md: "h-10 text-sm", lg: "h-[2.875rem] text-[0.9375rem]" };

/** Opens the resume PDF in a new tab (the browser's PDF viewer has its own download button). */
export function ResumeButtons({ size = "md", className = "" }: { size?: keyof typeof HEIGHT; className?: string }) {
  return (
    <a
      href={site.resume}
      target="_blank"
      rel="noopener"
      title="Open the resume in a new tab"
      className={`inline-flex items-center gap-2 rounded-[0.85rem] border border-line-strong bg-white/[0.02] px-3.5 font-medium text-fg transition-colors hover:border-fg ${HEIGHT[size]} ${className}`}
    >
      <FileIcon className="size-4 text-accent-ink" />
      Resume
    </a>
  );
}
