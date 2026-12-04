import { DISCLAIMER } from "@/lib/disclaimer";
import { TOOLS } from "@/modules/hub";

export default function DiagnosticPage() {
  const byPhase = new Map<number, number>();
  for (const t of TOOLS) byPhase.set(t.phase, (byPhase.get(t.phase) ?? 0) + 1);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-semibold" style={{ color: "var(--accent)" }}>
        Exile Hub
      </h1>
      <p className="mt-2" style={{ color: "var(--muted)" }}>
        Phase 0 — foundation build. No tools are available yet.
      </p>

      <section
        aria-labelledby="diag"
        className="mt-8 rounded-lg border p-4"
        style={{ borderColor: "var(--border)", background: "var(--card)" }}
      >
        <h2 id="diag" className="text-lg font-medium">
          Portal diagnostics
        </h2>
        <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
          <dt>Registered tools</dt>
          <dd data-testid="tool-count">{TOOLS.length}</dd>
          <dt>Status</dt>
          <dd>all planned</dd>
          <dt>Tools per phase</dt>
          <dd>
            {[...byPhase.entries()]
              .sort(([a], [b]) => a - b)
              .map(([p, n]) => `P${p}: ${n}`)
              .join(" · ")}
          </dd>
        </dl>
      </section>

      <footer className="mt-10 text-xs" style={{ color: "var(--muted)" }} data-testid="disclaimer">
        {DISCLAIMER}
      </footer>
    </main>
  );
}
