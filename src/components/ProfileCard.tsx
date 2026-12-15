import type {Profile} from "../types/profile.ts";
import { useNavigate } from "react-router-dom";

export default function ProfileCard({deviceName, id, status, logs}: Profile ) {

	const handleRedirect = useNavigate();
	const totalSpend: number = logs.reduce(
		(total, log) => total + log.cost,
		0
	);

	return (
		<article
			className="
			rounded-2xl border border-app-border
			bg-app-surface px-6 py-5
			transition-colors
			hover:border-app-border-strong
			hover:bg-app-surface-raised
			"
		>
			<div className="flex items-start justify-between gap-4">
				<h2 className="min-w-0 text-2xl font-semibold leading-tight">{deviceName}</h2>

				<span
					className="
					shrink-0 rounded-full
					bg-purple-500/15 px-2.5 py-1.5
					text-xs font-medium text-purple-200
					"
				>
					{status}
				</span>
			</div>

			<div className="mt-4">
				<p className="text-sm text-app-muted">Total spent</p>
				<p className="text-2xl font-semibold text-app-text">
					{`$${totalSpend}`}
				</p>
			</div>

			<button
				type="button"
				className="
				mt-5 rounded-lg bg-purple-600
				px-4 py-2.5 text-sm font-medium text-white
				transition-colors
				hover:bg-purple-300
				active:bg-purple-700
				focus-visible:outline-2
				focus-visible:outline-offset-2
				focus-visible:outline-purple-300
				"

				onClick={() => handleRedirect(`profile/${id}`)}
			>
				View details
			</button>
		</article>
	)
}