import type { Log } from "../types/profile";
import LogCard from "./LogCard.tsx";

interface DeviceLogsProps {
  logs: Log[];
}

export default function DeviceLogs({ logs }: DeviceLogsProps) {
  return (
    <section className="space-y-2">
			<h2 className="text-2xl font-semibold text-app-text">
				Records
			</h2>

			{/*TODO create a filter button that can filter logs by type*/}

      <div
        className="
          space-y-4 rounded-2xl
          border border-app-border
          bg-app-surface p-5
          sm:p-6
        "
      >
        {logs.length === 0 ? (
          <p className="py-8 text-center text-app-muted">
            No maintenance records yet.
          </p>
        ) : (
          logs.map((log) => (
            <LogCard key={log.id} log={log} />
          ))
        )}
      </div>
    </section>
  );
}