import { NavigationCard } from '@/shared/components/dashboard/navigation-card'

type PlayerSeasonCardProps = {
	isCurrent: boolean
	title: string
	playerClubName: string
}

export function PlayerSeasonCard({
	isCurrent,
	title,
	playerClubName,
}: PlayerSeasonCardProps) {
	return (
		<NavigationCard
			title={
				<>
					{title} {isCurrent ? '(Atual)' : ''}
				</>
			}
			description={playerClubName}
			className={isCurrent ? 'bg-accent text-accent-foreground' : undefined}
		/>
	)
}
