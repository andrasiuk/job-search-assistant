import { Link, Route, Routes } from "react-router";

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-5xl items-center px-6 py-4">
          <Link
            className="font-semibold tracking-tight"
            to="/"
            aria-label="Job Search Assistant home"
          >
            Job Search Assistant
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-sm font-medium text-muted-foreground">Local workspace</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Your job search, in one place.
        </h1>
        <section
          className="mt-8 max-w-2xl rounded-xl border border-border bg-card p-6 text-card-foreground"
          aria-labelledby="foundation-status"
        >
          <h2 id="foundation-status" className="text-lg font-semibold">
            Foundation in progress
          </h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            This is the accessible application shell. Product workflows are intentionally not
            implemented in the current engineering foundation.
          </p>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
