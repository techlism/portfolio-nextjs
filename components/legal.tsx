// Small, reusable building blocks for policy and legal pages (privacy policies, terms).
// Styled with plain Tailwind utilities so they don't depend on the typography plugin.
import type { ReactNode } from "react";

export function LegalPage({
  title,
  meta,
  children,
}: {
  title: string;
  meta: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="max-w-3xl py-6 text-base leading-relaxed lg:text-[17px]">
      <h1 className="text-4xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{meta}</p>
      <div className="mt-8 space-y-10">{children}</div>
    </article>
  );
}

export function Summary({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-lg border bg-neutral-50 p-4 dark:bg-neutral-900">
      <p>{children}</p>
    </aside>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-semibold tracking-tight">
        <a href={`#${id}`} className="hover:underline">
          {title}
        </a>
      </h2>
      <div className="mt-3 space-y-3 opacity-90">{children}</div>
    </section>
  );
}

export function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc space-y-2 pl-5">{children}</ul>;
}

export function Table({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2 pr-4 font-semibold">{head[0]}</th>
            <th className="py-2 font-semibold">{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a} className="border-b align-top last:border-b-0">
              <td className="py-2 pr-4 font-medium">{a}</td>
              <td className="py-2">{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
