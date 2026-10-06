import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold tracking-[0.2em] text-muted uppercase">Error 404</p>
      <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-fg transition-opacity hover:opacity-90"
      >
        Back to the home page
      </Link>
    </main>
  );
}
