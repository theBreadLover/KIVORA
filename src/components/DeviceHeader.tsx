import type { Profile } from "../types/profile";

interface DeviceHeaderProps {
  profile: Pick<Profile, "deviceName" | "status">;
  onBack: () => void;
}

export default function DeviceHeader({
  profile,
  onBack,
}: DeviceHeaderProps) {
  return (
    <header className="space-y-3 my-6">
      <button
        type="button"
        onClick={onBack}
        className="
          text-sm text-app-muted
          transition-colors
          hover:text-purple-300
        "
      >
        ← Back to profiles
      </button>

      <div className="space-y-1.5">
        <h1 className="text-4xl font-bold tracking-tight text-app-text sm:text-5xl">
          {profile.deviceName}
        </h1>

        <span
          className="
            inline-flex rounded-full
            bg-purple-500/15 px-3 py-1
            text-sm font-medium text-purple-200
          "
        >
          {profile.status}
        </span>
      </div>
    </header>
  );
}