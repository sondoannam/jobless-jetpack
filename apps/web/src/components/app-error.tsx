import type { ErrorComponentProps } from "@tanstack/react-router";

export function AppError({ error, reset }: ErrorComponentProps) {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 px-6 text-slate-100">
      <section className="max-w-lg">
        <h1 className="text-3xl font-semibold">The application shell failed</h1>
        <p className="mt-4 text-slate-400">{error.message}</p>
        <button
          className="mt-6 rounded-md bg-cyan-400 px-4 py-2 font-medium text-slate-950"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </section>
    </main>
  );
}
