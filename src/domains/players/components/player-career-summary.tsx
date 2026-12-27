import { useQuery } from '@tanstack/react-query'
import {
	Section,
	SectionGroup,
	SectionHeader,
	SectionTitle,
} from '@/shared/components/dashboard/section'
import { seasonQueries } from '../queries/seasons'
import { PlayerCareerStatsCard } from './cards/player-career-stats-card'
import { PlayerCareerAchievements } from './player-career-achievements'
import { CareerSummarySkeleton } from './player-career-summary-skeleton'
import { PlayerCareerSummaryHelp } from './player-career-summary-help'

export function PlayerCareerSummary({ playerId }: { playerId: string }) {
	const { data: careerSummary, isLoading: isLoadingCareerSummary } = useQuery({
		...seasonQueries.careerSummary(playerId),
		throwOnError: true,
	})

	if (isLoadingCareerSummary) {
		return <CareerSummarySkeleton />
	}

	if (!careerSummary) {
		return null
	}

	return (
		<SectionGroup>
			<Section>
				<SectionHeader>
					<SectionTitle>Estatísticas gerais</SectionTitle>
					<PlayerCareerSummaryHelp />
				</SectionHeader>
				<PlayerCareerStatsCard stats={careerSummary.stats} />
			</Section>

			<Section>
				<SectionTitle>Títulos conquistados</SectionTitle>
				<PlayerCareerAchievements
					achievementGroups={careerSummary.achievementGroups}
				/>
			</Section>
		</SectionGroup>
	)
}
