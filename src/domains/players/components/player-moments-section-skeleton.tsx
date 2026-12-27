import { Section } from '@/shared/components/dashboard/section'
import { SectionTitleSkeleton } from '@/shared/components/dashboard/section-title-skeleton'
import { PlayerMomentsFormSkeleton } from './player-moments-form/skeleton'
import { PlayerMomentsSkeleton } from './player-moments-skeleton'

export function PlayerMomentsSectionSkeleton() {
	return (
		<Section>
			<SectionTitleSkeleton />
			<PlayerMomentsFormSkeleton />
			<PlayerMomentsSkeleton />
		</Section>
	)
}
