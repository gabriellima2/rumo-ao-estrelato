import { useMemo, useState } from 'react'
import { ExpandableCard } from '@/shared/components/dashboard/expandable-card'
import { CardList, CardListItem } from '@/shared/components/dashboard/card-list'
import { Section, SectionTitle } from '@/shared/components/dashboard/section'
import { PlayerStatsGrid } from './player-stats-grid'
import type { SeasonDetailSegment } from '../api/types/seasons'

type PlayerSeasonClubStatsProps = {
	segments: SeasonDetailSegment[]
	isCurrentSeason: boolean
}

export function PlayerSeasonClubStats({
	segments,
	isCurrentSeason,
}: PlayerSeasonClubStatsProps) {
	const hasStats = useMemo(
		() => segments.some((segment) => segment.stats),
		[segments],
	)

	const hasMultipleSegments = segments.length > 1
	const isSingleClubPastSeason = !isCurrentSeason && !hasMultipleSegments

	const [expandedSeasonId, setExpandedSeasonId] = useState<string | null>(() =>
		isSingleClubPastSeason && segments[0] ? segments[0].seasonId : null,
	)

	function toggleSegment(seasonId: string) {
		setExpandedSeasonId((current) => (current === seasonId ? null : seasonId))
	}

	if (!hasStats && !hasMultipleSegments) {
		return null
	}

	return (
		<Section>
			{isSingleClubPastSeason ? null : (
				<SectionTitle>Estatísticas por clube</SectionTitle>
			)}
			<CardList>
				{segments.map((segment) => {
					const isExpanded = expandedSeasonId === segment.seasonId
					const showCurrentBadge = isCurrentSeason && segment.isCurrent

					return (
						<CardListItem key={segment.seasonId}>
							<ExpandableCard
								title={
									<>
										{segment.club.name}
										{showCurrentBadge ? (
											<span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-medium text-white">
												Atual
											</span>
										) : null}
									</>
								}
								titleClassName="flex items-center gap-2 text-lg"
								description={
									hasMultipleSegments
										? `Passagem ${segment.stintIndex}`
										: 'Clube'
								}
								isExpanded={isExpanded}
								onToggle={() => toggleSegment(segment.seasonId)}
								cardClassName={
									showCurrentBadge
										? 'border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950/30'
										: undefined
								}
							>
								<div className="mt-2">
									{segment.stats ? (
										<PlayerStatsGrid
											stats={segment.stats}
											className="bg-card rounded-lg border p-3"
										/>
									) : (
										<p className="bg-card text-muted-foreground rounded-lg border p-3 text-sm">
											Em andamento
										</p>
									)}
								</div>
							</ExpandableCard>
						</CardListItem>
					)
				})}
			</CardList>
		</Section>
	)
}
