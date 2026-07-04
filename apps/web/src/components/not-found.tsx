import { Link } from "@tanstack/react-router";

export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 px-6 text-slate-100">
      <section>
        <h1 className="text-3xl font-semibold">Page not found</h1>
        <Link className="mt-4 inline-block text-cyan-300" to="/">
          Return to Jobless Jetpack
        </Link>
      </section>
    </main>
  );
}
