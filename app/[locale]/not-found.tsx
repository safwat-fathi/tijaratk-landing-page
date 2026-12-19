import type { Metadata } from "next";

import { NotFoundView } from "./NotFoundView";

export const metadata: Metadata = {
  title: "Page not found — Tijaratk",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundView />;
}
