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
      className="portfolio-terminal min-w-0 w-full max-w-lg overflow-hidden rounded-2xl"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-4 sm:px-5">
        <div aria-hidden="true" className="flex shrink-0 gap-2">
          <span className="size-3 rounded-full bg-red-400/75" />
          <span className="size-3 rounded-full bg-amber-300/75" />
          <span className="size-3 rounded-full bg-emerald-400/75" />
        </div>
        <span className="ml-2 min-w-0 truncate font-mono text-xs text-[var(--color-text-muted)]">praneeth@ai-lab ~ zsh</span>
      </div>

      <div className="space-y-5 px-4 py-6 font-mono text-sm sm:px-7 sm:py-8">
        {entries.map(({ command, output }) => (
          <div key={command}>
            <p><span aria-hidden="true" className="text-[var(--color-primary)]">$ </span>{command}</p>
            <p className="mt-1 border-l border-[var(--color-primary)]/25 pl-3 break-words text-[var(--color-success)]">{output}</p>
          </div>
        ))}
        <div aria-hidden="true" className="flex items-center gap-2 text-[var(--color-primary)]">
          $ <span className="inline-block h-4 w-2 bg-current motion-safe:animate-[pulse_1s_ease-in-out_3]" />
        </div>
      </div>
    </div>
  );
}
