import { useQuery } from '@tanstack/react-query'
import { Section, SectionTitle } from '@/shared/components/dashboard/section'
import { momentTypeQueries } from '../queries/moment-types'
import { momentQueries } from '../queries/moments'
import { PlayerMoments } from './player-moments'
import { PlayerMomentsForm } from './player-moments-form'
import { PlayerMomentsSectionSkeleton } from './player-moments-section-skeleton'

export function PlayerMomentsSection({
	playerId,
	segmentSeasonIds,
	currentSeasonId,
	isCurrentSeason,
}: {
	playerId: string
	segmentSeasonIds: string[]
	currentSeasonId: string
	isCurrentSeason: boolean
}) {
	const { data: momentTypes, isLoading: isLoadingMomentTypes } = useQuery({
		...momentTypeQueries.selectable(),
		throwOnError: true,
	})

	const { data: moments, isLoading: isLoadingMoments } = useQuery({
		...momentQueries.bySeasonIds(segmentSeasonIds),
		throwOnError: true,
	})

	if (isLoadingMomentTypes || isLoadingMoments) {
		return <PlayerMomentsSectionSkeleton />
	}

	if (!momentTypes || !moments) {
		return null
	}

	return (
		<Section>
			<SectionTitle>Momentos</SectionTitle>
			{isCurrentSeason && (
				<PlayerMomentsForm
					playerId={playerId}
					seasonId={currentSeasonId}
					momentTypes={momentTypes}
				/>
			)}
			<PlayerMoments moments={moments} />
		</Section>
	)
}
