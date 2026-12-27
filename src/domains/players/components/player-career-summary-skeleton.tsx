import { Section, SectionGroup } from '@/shared/components/dashboard/section'
import { SectionTitleSkeleton } from '@/shared/components/dashboard/section-title-skeleton'
import { PlayerCareerStatsCardSkeleton } from './cards/player-career-stats-card-skeleton'
import { PlayerCareerAchievementsSkeleton } from './player-career-achievements-skeleton'

export function CareerSummarySkeleton() {
	return (
		<SectionGroup>
			<Section>
				<SectionTitleSkeleton />
				<PlayerCareerStatsCardSkeleton />
			</Section>
			<Section>
				<SectionTitleSkeleton />
				<PlayerCareerAchievementsSkeleton />
			</Section>
		</SectionGroup>
	)
}
