import Link from "next/link";
import PreviewBar from "@/components/looks/preview-bar";
import { looks } from "@/lib/looks";

export const metadata = {
  title: "Choose a look · Gurkirat",
  description: "Four visual versions of the same portfolio. The live homepage stays as it is until one is chosen.",
};

export default function LooksIndexPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] px-5 py-16 text-neutral-950 sm:px-8">
      <div className="mx-auto max-w-3xl pb-24">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          Same site, four looks
        </p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight sm:text-5xl">
          Pick the one to ship.
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-neutral-600">
          The content is the same on every page. The live homepage is unchanged
          until you choose. Open a look, then tell me which one to deploy.
        </p>
        <ul className="mt-12 border-t border-neutral-200">
          {looks.map((look) => (
            <li key={look.slug} className="border-b border-neutral-200">
              <Link
                href={`/looks/${look.slug}`}
                className="grid gap-5 py-8 sm:grid-cols-[8.5rem_1fr_auto] sm:items-center"
              >
                <span className="flex gap-2" aria-hidden="true">
                  {look.swatches.map((color) => (
                    <span
                      key={color}
                      className="h-10 w-10 rounded-full border border-black/10"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </span>
                <span>
                  <span className="block text-2xl tracking-tight">{look.name}</span>
                  <span className="mt-1 block text-neutral-600">{look.mood}</span>
                  <span className="mt-1 block text-sm text-neutral-500">{look.bestFor}</span>
                </span>
                <span className="text-sm text-neutral-800">Open</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-neutral-500">
          <Link href="/" className="underline">
            Back to the current site
          </Link>
        </p>
      </div>
      <PreviewBar />
    </div>
  );
}
