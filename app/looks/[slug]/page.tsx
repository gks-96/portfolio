import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import Atelier from "@/components/looks/atelier";
import Editorial from "@/components/looks/editorial";
import Ink from "@/components/looks/ink";
import Signal from "@/components/looks/signal";
import { looks, type LookSlug } from "@/lib/looks";

const views: Record<LookSlug, () => ReactElement> = {
  editorial: Editorial,
  ink: Ink,
  atelier: Atelier,
  signal: Signal,
};

export function generateStaticParams() {
  return looks.map((look) => ({ slug: look.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const look = looks.find((item) => item.slug === params.slug);
  if (!look) {
    return { title: "Look" };
  }
  return {
    title: `${look.name} preview · Gurkirat`,
    description: look.mood,
  };
}

export default function LookPage({ params }: { params: { slug: string } }) {
  const look = looks.find((item) => item.slug === params.slug);
  if (!look) {
    notFound();
  }
  const View = views[look.slug];
  return <View />;
}
