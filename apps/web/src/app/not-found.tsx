import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 px-6">
      <h1 className="font-heading text-3xl font-semibold">Page not found</h1>
      <p className="text-muted">The page you requested is unavailable.</p>
      <Link className="w-fit font-medium underline underline-offset-4" href="/">
        Return home
      </Link>
    </main>
  );
}
