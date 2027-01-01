export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-5xl flex-col px-6 py-10 sm:px-12">
      <header className="font-heading text-lg font-bold tracking-tight">
        Make My Marriage
      </header>
      <section className="flex flex-1 flex-col justify-center py-20">
        <h1 className="max-w-3xl font-heading text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
          Wedding planning,
          <br />
          thoughtfully organized.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
          A shared space for couples and families. The application foundation is
          ready for the next phase of development.
        </p>
      </section>
    </main>
  );
}
