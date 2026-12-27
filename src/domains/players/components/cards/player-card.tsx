import { getPlayerPositionLabel } from '@/domains/players/catalog/positions'
import { NavigationCard } from '@/shared/components/dashboard/navigation-card'
import type { PlayerPosition } from '@/domains/players/catalog/positions'

type PlayerCardProps = {
	firstName: string
	lastName: string
	position: PlayerPosition
}

export function PlayerCard({ firstName, lastName, position }: PlayerCardProps) {
	return (
		<NavigationCard
			title={
				<>
					{firstName} {lastName}
				</>
			}
			description={getPlayerPositionLabel(position)}
		/>
	)
}
