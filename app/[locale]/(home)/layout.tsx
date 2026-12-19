import { ReactNode } from "react";

import { Footer } from "@/lib/components/Footer";

export default function HomeLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    // Home is English-only; keep it LTR even under /ar.
    <div dir="ltr" lang="en">
      {children}
      <Footer />
    </div>
  );
}
