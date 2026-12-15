import type {Profile} from "../types/profile.ts";
import ProfileCard from "./ProfileCard.tsx";

type ProfileListProps = {
	data: Profile[];
}

export default function ProfileList({data}: ProfileListProps) {
	return (
			<section className="
			mt-6 grid gap-5
			sm:grid-cols-2
			lg:grid-cols-3
			"
			>
				{data.map((profile: Profile) => (
					<ProfileCard key={profile.id} {...profile} />
				))}
		</section>
	)
}