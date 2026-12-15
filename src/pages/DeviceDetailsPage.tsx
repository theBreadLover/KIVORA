import {useParams} from "react-router-dom";
import type {Profile} from "../types/profile";
import {mockData} from "../lib/mockdata.ts";
import DeviceHeader from "../components/DeviceHeader";
import DeviceOverview from "../components/DeviceOverview";
import DeviceLogs from "../components/DeviceLogs.tsx";

export default function DeviceDetailsPage() {
	const { id } = useParams<string>();

	const profile: Profile = mockData[id - 1];
	const totalSpent: number = profile.logs.reduce(
		(total, log) => total + log.cost,
		0
	);

	return (
		<div className="mt-6">
			<DeviceHeader profile={profile} onBack={() => history.back()} />
			<DeviceOverview profile={profile} totalSpent={totalSpent} />
			<DeviceLogs logs={profile.logs} />
		</div>
	)
}