import { CopyCommand } from "../components/copy-command";
import { Section } from "../components/section";

export function HowItWorks() {
  return (
    <Section
      id="how-it-works"
      kicker="How it works"
      title="Register. Install. Own."
    >
      <div className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-[color:var(--color-accent)]">01</span>
            <h3 className="text-base font-semibold text-[color:var(--color-fg)]">
              Register once
            </h3>
          </div>
          <p className="text-[13px] leading-relaxed text-[color:var(--color-fg-muted)]">
            Stored in package.json. No components.json required.
          </p>
          <CopyCommand
            command="bunx --bun shadcn@latest registry add '@cligentic=https://cligentic.railly.dev/r/{name}.json'"
            variant="inline"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-[color:var(--color-accent)]">02</span>
            <h3 className="text-base font-semibold text-[color:var(--color-fg)]">
              Find and install
            </h3>
          </div>
          <p className="text-[13px] leading-relaxed text-[color:var(--color-fg-muted)]">
            Search, view, and add non-component code by name.
          </p>
          <CopyCommand
            command="bunx --bun shadcn@latest add @cligentic/open-url"
            variant="inline"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11px] text-[color:var(--color-accent)]">03</span>
            <h3 className="text-base font-semibold text-[color:var(--color-fg)]">
              Own it forever
            </h3>
          </div>
          <p className="text-[13px] leading-relaxed text-[color:var(--color-fg-muted)]">
            Edit it, delete lines, add brand colors. Zero runtime dependency on
            cligentic.
          </p>
          <pre className="overflow-hidden rounded-lg border border-[color:var(--color-bg-border)] bg-[color:var(--color-bg)] p-4 font-mono text-[12px] leading-relaxed">
            <span className="text-[color:var(--color-fg-dim)]">
              {"$ bun pm ls | grep cligentic\n"}
            </span>
            <span className="text-[color:var(--color-accent)]">{"(nothing)"}</span>
          </pre>
        </div>
      </div>
    </Section>
  );
}
