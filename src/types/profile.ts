export type LogType = | "maintenance" | "replacement" | "fix" | "other";

export type ProfileStatus = | "Active" | "Postponed" | "Abandoned";

export type Log = {
	id: number;
	type: LogType;
	description: string;
	cost: number;
}

export type Profile = {
	id: number;
	deviceName: string;
	status: ProfileStatus;
	logs: Log[];
}

