import PreviewBar from "@/components/looks/preview-bar";
import type { LookSlug } from "@/lib/looks";

export default function LookFrame({
  slug,
  className,
  children,
  preview = true,
}: {
  slug: LookSlug;
  className: string;
  children: React.ReactNode;
  preview?: boolean;
}) {
  return (
    <>
      <div className={`min-h-screen ${preview ? "pb-28" : ""} ${className}`}>{children}</div>
      {preview ? <PreviewBar current={slug} /> : null}
    </>
  );
}
