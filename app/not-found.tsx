import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-5 pt-16 pb-10">
      <h1 className="display">This page does not exist.</h1>
      <Link href="/" className="link py-2">
        Go to the home page
      </Link>
    </div>
  );
}
