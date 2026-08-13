import { CopyCommand } from "../components/copy-command";
import { Section } from "../components/section";

export function Skills() {
  return (
    <Section
      id="skills"
      kicker="Agent workflow"
      title="One skill. Adopt proven CLI primitives before rewriting them."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <article className="flex flex-col gap-4 rounded-2xl border border-[color:var(--color-bg-border)] bg-[color:var(--color-bg-elevated)] p-7">
          <div className="font-mono text-[11px] uppercase tracking-widest text-[color:var(--color-accent)]">
            Default branch
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-[color:var(--color-fg)]">
            Adopt blocks into your CLI.
          </h3>
          <p className="text-sm text-[color:var(--color-fg-muted)]">
            Searches the live registry, protects existing contracts, and runs{" "}
            <code className="font-mono text-[12px] text-[color:var(--color-fg)]">
              bunx --bun shadcn@latest add
            </code>
            . No components.json required.
          </p>
          <CopyCommand
            command="bunx --bun skills add Railly/cligentic --skill cligentic"
            variant="hero"
          />
        </article>

        <article className="flex flex-col gap-4 rounded-2xl border border-[color:var(--color-bg-border)] bg-[color:var(--color-bg-elevated)] p-7">
          <div className="font-mono text-[11px] uppercase tracking-widest text-[color:var(--color-accent)]">
            Authoring branch
          </div>
          <h3 className="text-xl font-semibold tracking-tight text-[color:var(--color-fg)]">
            Extract a primitive into a new block.
          </h3>
          <p className="text-sm text-[color:var(--color-fg-muted)]">
            The same skill picks the layer, writes the registry contract and docs, rebuilds every
            distribution surface, and proves a clean consumer can install it.
          </p>
        </article>
      </div>
    </Section>
  );
}
