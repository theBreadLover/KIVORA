import type { Log } from "../types/profile";

interface LogCardProps {
  log: Log;
}

export default function LogCard({ log }: LogCardProps) {
  return (
    <article
      className="
        rounded-xl border border-app-border
        bg-app-surface-raised p-4
        sm:p-5
      "
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className="
            rounded-full bg-purple-500/15
            px-3 py-1 text-xs font-medium
            capitalize text-purple-200
          "
        >
          {log.type}
        </span>

        <span className="shrink-0 font-semibold text-app-text">
          ${log.cost.toFixed(2)}
        </span>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-app-text-soft">
        {log.description}
      </p>
    </article>
  );
}