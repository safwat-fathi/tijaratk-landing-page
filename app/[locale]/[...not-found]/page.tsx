import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getCopy, toLang } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const t = getCopy(toLang((await params).locale));
  return {
    title: `${t.notFoundTitle} — ${t.brand}`,
    robots: { index: false, follow: false },
  };
}

export default function NotFoundCatchAll() {
  notFound();
}
