import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center bg-cyber-black">
      <p className="font-mono text-sm tracking-widest text-zinc-500">ERROR 404</p>
      <h1 className="font-extrabold text-4xl sm:text-6xl text-white uppercase tracking-tight">Page not found</h1>
      <p className="max-w-md text-zinc-400">
        The page you were looking for does not exist or has moved. Try one of these instead:
      </p>
      <nav aria-label="Helpful links" className="flex flex-wrap justify-center gap-3 font-mono text-sm">
        <Link href="/" className="px-4 py-2 rounded-full border border-zinc-700 text-white hover:border-zinc-500">Home</Link>
        <Link href="/#projects" className="px-4 py-2 rounded-full border border-zinc-800 text-zinc-300 hover:text-white">Projects</Link>
        <Link href="/#experience" className="px-4 py-2 rounded-full border border-zinc-800 text-zinc-300 hover:text-white">Experience</Link>
        <Link href="/#contact" className="px-4 py-2 rounded-full border border-zinc-800 text-zinc-300 hover:text-white">Contact</Link>
      </nav>
    </main>
  );
}
