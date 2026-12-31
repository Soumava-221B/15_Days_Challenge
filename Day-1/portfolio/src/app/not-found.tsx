import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="py-20 lg:py-28">
      <h1 className="text-4xl font-extrabold tracking-[-0.02em] sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-[34rem] text-lg text-muted">
        This address doesn’t match a page here. Everything on the site is on the
        home page.
      </p>
      <p className="mt-8">
        <Link href="/" className="text-link text-lg">
          Go to the home page
        </Link>
      </p>
    </div>
  );
}
