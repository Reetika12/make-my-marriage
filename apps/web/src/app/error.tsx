"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto flex min-h-svh max-w-xl flex-col justify-center gap-6 px-6">
      <h1 className="font-heading text-3xl font-semibold">
        Something went wrong
      </h1>
      <p className="text-muted">Please try loading this page again.</p>
      <button
        type="button"
        onClick={reset}
        className="w-fit rounded-lg bg-forest px-5 py-3 font-medium text-ivory"
      >
        Try again
      </button>
    </main>
  );
}
