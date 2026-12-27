import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from '@/shared/components/ui/card'
import { hasAnyCareerStats } from '../../utils/aggregate-player-season-stats'
import { PlayerStatsGrid } from '../player-stats-grid'
import type { AggregatedPlayerSeasonStats } from '../../utils/aggregate-player-season-stats'

type PlayerCareerStatsCardProps = {
	stats: AggregatedPlayerSeasonStats
}

export function PlayerCareerStatsCard({ stats }: PlayerCareerStatsCardProps) {
	const hasStats = hasAnyCareerStats(stats)

	return (
		<Card>
			<CardHeader>
				<CardTitle className="text-lg">Carreira</CardTitle>
			</CardHeader>
			<CardContent>
				{hasStats ? (
					<PlayerStatsGrid stats={stats} />
				) : (
					<p className="text-muted-foreground text-sm">
						Nenhuma estatística registrada
					</p>
				)}
			</CardContent>
		</Card>
	)
}
