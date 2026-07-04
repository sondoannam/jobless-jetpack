import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

import { healthQueryOptions } from "../features/system/health.query.js";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const health = useQuery(healthQueryOptions());

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-slate-100">
      <div className="mx-auto max-w-5xl">
        <header className="border-b border-slate-800 pb-8">
          <h1 className="text-4xl font-semibold tracking-tight">
            Jobless Jetpack
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-400">
            Production foundation for a truthful, evidence-backed job
            application workflow.
          </p>
        </header>

        <section className="mt-12" aria-labelledby="system-status">
          <h2 id="system-status" className="text-sm font-medium text-slate-400">
            System status
          </h2>
          <p className="mt-3 text-2xl font-medium">
            {health.isPending
              ? "Connecting to API"
              : health.isError
                ? "API unavailable"
                : "API connected"}
          </p>
          {health.data ? (
            <p className="mt-2 text-slate-500">
              {health.data.service} · {health.data.version}
            </p>
          ) : null}
        </section>
      </div>
    </main>
  );
}
