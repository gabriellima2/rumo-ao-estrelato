import { cn } from '@/shared/lib/utils'
import { PLAYER_STAT_FIELDS } from '../catalog/season-stats'
import type { SeasonStatsView } from '../api/types/seasons'

type PlayerStatsGridProps = {
	stats: SeasonStatsView
	className?: string
}

export function PlayerStatsGrid({ stats, className }: PlayerStatsGridProps) {
	return (
		<dl className={cn('grid grid-cols-2 gap-3 sm:grid-cols-3', className)}>
			{PLAYER_STAT_FIELDS.map(({ key, label }) => (
				<div key={key}>
					<dt className="text-muted-foreground text-xs">{label}</dt>
					<dd className="text-sm font-medium">{stats[key]}</dd>
				</div>
			))}
		</dl>
	)
}
