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
  const textColor = tone === "ink" ? "#1F1F1F" : "#FFFFFF";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2"
      aria-label={`${name} home`}
    >
      <svg
        viewBox="0 0 220 180"
        className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-105"
        aria-hidden
      >
        <g
          fill="none"
          stroke="#B85C38"
          strokeWidth="14"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          <path d="M 60 45 Q 100 40 110 15 Q 120 40 160 45" />
          <path d="M 75 75 Q 95 60 102 60 L 102 145 L 118 145 L 118 60 Q 125 60 145 75" />
        </g>
      </svg>

      <span
        className="font-display text-2xl font-extrabold tracking-tight"
        style={{ color: textColor }}
      >
        {name?.toUpperCase()}
      </span>
    </Link>
  );
}
