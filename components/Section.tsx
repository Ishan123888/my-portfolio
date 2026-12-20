import Reveal from "./Reveal";

export default function Section({ id, title, sub, children }: { id: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl border-t border-line/80 px-5 py-14 md:py-20">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="neon-line h-0.5 w-8 bg-signal" aria-hidden="true" />
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        </div>
        {sub && <p className="mt-3 max-w-2xl text-muted">{sub}</p>}
      </Reveal>
      <div className="mt-8">{children}</div>
    </section>
  );
}
