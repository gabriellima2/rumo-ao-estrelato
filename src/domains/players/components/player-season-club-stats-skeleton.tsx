import { CardListSkeleton } from '@/shared/components/dashboard/card-list-skeleton'
import { Section } from '@/shared/components/dashboard/section'
import { SectionTitleSkeleton } from '@/shared/components/dashboard/section-title-skeleton'

export function PlayerSeasonClubStatsSkeleton() {
	return (
		<Section>
			<SectionTitleSkeleton />
			<CardListSkeleton count={1} />
		</Section>
	)
}
