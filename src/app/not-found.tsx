import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="container-page flex min-h-screen flex-col items-center justify-center gap-5 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="text-4xl font-semibold tracking-tight text-fg sm:text-5xl">Page not found</h1>
      <p className="max-w-md text-muted">This page doesn&apos;t exist or has moved. Try one of these:</p>
      <nav aria-label="Helpful links" className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/#projects" className="btn-secondary">Projects</Link>
        <Link href="/#experience" className="btn-secondary">Experience</Link>
        <Link href="/#contact" className="btn-secondary">Contact</Link>
      </nav>
    </main>
  );
}
