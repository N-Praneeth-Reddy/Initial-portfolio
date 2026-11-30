import { SITE_CONFIG } from "@/lib/constants";

const entries = [
  { command: "whoami", output: `${SITE_CONFIG.name} · ${SITE_CONFIG.title} at Infosys` },
  { command: "cat focus.txt", output: "AI agents · LLM workflows · RAG pipelines" },
  { command: "cat stack.txt", output: "Python · LangGraph · FastAPI · AWS" },
];

export function ProfileTerminal() {
  return (
    <div
      role="region"
      aria-label="Terminal profile"
      className="min-w-0 w-full max-w-lg overflow-hidden rounded-xl border border-[var(--color-primary)]/25 bg-[var(--color-surface)] shadow-[0_0_40px_rgba(108,99,255,0.08)]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div aria-hidden="true" className="flex shrink-0 gap-2">
          <span className="size-3 rounded-full bg-red-400/75" />
          <span className="size-3 rounded-full bg-amber-300/75" />
          <span className="size-3 rounded-full bg-emerald-400/75" />
        </div>
        <span className="ml-2 font-mono text-xs text-[var(--color-text-muted)]">praneeth@ai-lab ~ zsh</span>
      </div>

      <div className="space-y-4 px-4 py-5 font-mono text-sm sm:px-6">
        {entries.map(({ command, output }) => (
          <div key={command}>
            <p><span aria-hidden="true" className="text-[var(--color-primary)]">$ </span>{command}</p>
            <p className="break-words text-[var(--color-success)]">{output}</p>
          </div>
        ))}
        <div aria-hidden="true" className="flex items-center gap-2 text-[var(--color-primary)]">
          $ <span className="inline-block h-4 w-2 bg-current motion-safe:animate-[pulse_1s_ease-in-out_3]" />
        </div>
      </div>
    </div>
  );
}
