import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  // Next adds its own noindex tag. Without these, the layout would also ask for this page to be indexed as the home page.
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-5 pt-16 pb-10">
      <h1 className="display">Page not found</h1>
      <Link href="/" className="flex min-h-11 items-center">
        <span className="link">Return to the home page</span>
      </Link>
    </div>
  );
}
