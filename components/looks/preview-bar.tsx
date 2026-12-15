import Link from "next/link";
import { looks } from "@/lib/looks";

export default function PreviewBar({ current }: { current?: string }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[70] flex justify-center p-3 sm:p-4">
      <nav
        aria-label="Preview looks"
        className="pointer-events-auto flex max-w-[calc(100vw-1rem)] items-center gap-0.5 overflow-x-auto rounded-full border border-black/10 bg-white/95 px-1 py-1 text-[13px] text-neutral-800 shadow-[0_10px_40px_rgba(0,0,0,0.14)]"
        style={{ fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif" }}
      >
        <span className="hidden shrink-0 px-2 text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400 sm:inline">
          Preview
        </span>
        <Link
          href="/"
          className="shrink-0 rounded-full px-2.5 py-1 text-neutral-700 transition hover:bg-neutral-100"
        >
          Current
        </Link>
        {looks.map((look) => {
          const active = look.slug === current;
          return (
            <Link
              key={look.slug}
              href={`/looks/${look.slug}`}
              aria-current={active ? "page" : undefined}
              className={`shrink-0 rounded-full px-2.5 py-1 transition ${
                active
                  ? "bg-neutral-950 text-white"
                  : "text-neutral-700 hover:bg-neutral-100"
              }`}
            >
              {look.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
