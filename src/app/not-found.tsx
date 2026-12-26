import Link from "next/link";
import { Mark } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-dvh flex-col items-start justify-center py-24">
      <Mark className="size-9 text-fg" />
      <p className="label mt-10">Error 404</p>
      <h1 className="mt-4 font-display text-[clamp(2.4rem,7vw,5rem)] leading-[1]">
        This page is <em className="text-accent-ink">off the map</em>.
      </h1>
      <p className="mt-6 max-w-md text-lg text-muted">The link may be old, or the page has moved.</p>
      <Link href="/" className="btn btn-primary mt-10">
        Back to the homepage
      </Link>
    </div>
  );
}
