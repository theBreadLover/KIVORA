import type { Profile } from "../types/profile";

interface DeviceOverviewProps {
  profile: Pick<Profile, "id" | "logs">;
  totalSpent: number;
}

export default function DeviceOverview({
  profile,
  totalSpent,
}: DeviceOverviewProps) {
  return (
    <section className="space-y-2 my-6">
      <h2 className="text-2xl font-semibold text-app-text">
        Overview
      </h2>

      <div
        className="
          rounded-2xl border border-app-border
          bg-app-surface p-6
        "
      >
        <dl className="space-y-5">
          <div>
            <dt className="text-sm text-app-muted">
              Total spent
            </dt>

            <dd className="mt-1 text-3xl font-semibold text-app-text">
              ${totalSpent.toFixed(2)}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-app-muted">
              Maintenance records
            </dt>

            <dd className="mt-1 text-lg font-medium text-app-text">
              {profile.logs.length}
            </dd>
          </div>

          <div>
            <dt className="text-sm text-app-muted">
              Device ID
            </dt>

            <dd className="mt-1 text-lg font-medium text-app-text">
              #{String(profile.id).padStart(4, "0")}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}