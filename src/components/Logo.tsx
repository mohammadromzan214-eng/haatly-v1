import Link from "next/link";
import { site } from "@/lib/site";

export function Logo({
  tone = "ink",
  href = "/",
  name = site.name,
}: {
  tone?: "ink" | "paper";
  href?: string;
  name?: string;
}) {
  const color = tone === "ink" ? "text-ink" : "text-paper";

  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-3 ${color}`}
      aria-label={`${name} home`}
    >
      <svg
        viewBox="0 0 64 64"
        className="size-10 shrink-0"
        aria-hidden
      >
        {/* Roof */}
        <path
          d="M14 18 L32 6 L50 18"
          fill="none"
          stroke="#B85C38"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top Arms */}
        <path
          d="M20 26 Q32 18 44 26"
          fill="none"
          stroke="#B85C38"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Main T */}
        <path
          d="M32 20 V52"
          fill="none"
          stroke="#B85C38"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>

      <span className="font-display text-2xl font-extrabold tracking-tight">
        {name?.toUpperCase()}
      </span>
    </Link>
  );
}