import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useMemo } from 'react'
import { getPlayerPositionLabel } from '@/domains/players/catalog/positions'
import { PlayerSeasonClubStats } from '@/domains/players/components/player-season-club-stats'
import { PlayerSeasonClubStatsSkeleton } from '@/domains/players/components/player-season-club-stats-skeleton'
import { PlayerSeasonHeaderActions } from '@/domains/players/components/player-season-header-actions'
import { PlayerSeasonInfo } from '@/domains/players/components/player-season-info'
import { PlayerSeasonInfoSkeleton } from '@/domains/players/components/player-season-info-skeleton'
import { PlayerMomentsSection } from '@/domains/players/components/player-moments-section'
import { PlayerMomentsSectionSkeleton } from '@/domains/players/components/player-moments-section-skeleton'
import { seasonQueries } from '@/domains/players/queries/seasons'
import { BackButton } from '@/shared/components/buttons/back-button'
import { BackButtonSkeleton } from '@/shared/components/buttons/back-button-skeleton'
import { Shell, ShellContent } from '@/shared/components/dashboard/shell'
import {
	Header,
	HeaderDescription,
	HeaderStart,
	HeaderTextGroup,
	HeaderTitle,
} from '@/shared/components/dashboard/header'
import { HeaderTitleSkeleton } from '@/shared/components/dashboard/header-title-skeleton'
import { SectionGroup } from '@/shared/components/dashboard/section'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_protected/players/seasons/$seasonId/')({
	head: getRouteHead('Temporada'),
	component: RouteComponent,
})

function RouteComponent() {
	const { seasonId } = Route.useParams()

	const { data: seasonDetail, isLoading: isLoadingSeasonDetail } = useQuery({
		...seasonQueries.detail(seasonId),
		throwOnError: true,
	})

	const segments = useMemo(() => seasonDetail?.segments ?? [], [seasonDetail])
	const season = seasonDetail?.season
	const player = seasonDetail?.player

	const segmentSeasonIds = useMemo(
		() => segments.map((segment) => segment.seasonId),
		[segments],
	)

	const currentSeasonId = useMemo(
		() =>
			segments.find((segment) => segment.isCurrent)?.seasonId ??
			season?.currentSeasonId ??
			seasonId,
		[segments, season, seasonId],
	)

	return (
		<Shell>
			<ShellContent>
				<Header>
					<HeaderStart>
						{isLoadingSeasonDetail ? (
							<BackButtonSkeleton />
						) : (
							<BackButton
								to={seasonDetail ? '/players/$playerId' : '/players'}
								params={
									seasonDetail
										? { playerId: seasonDetail.player.id }
										: undefined
								}
							/>
						)}
						<HeaderTextGroup>
							{isLoadingSeasonDetail ? (
								<HeaderTitleSkeleton />
							) : season && player ? (
								<>
									<HeaderTitle>{season.title}</HeaderTitle>
									<HeaderDescription>
										{player.firstName} {player.lastName} ·{' '}
										{getPlayerPositionLabel(player.position)} ·{' '}
										{player.countryName}
									</HeaderDescription>
								</>
							) : (
								<HeaderTitle>Temporada não encontrada</HeaderTitle>
							)}
						</HeaderTextGroup>
					</HeaderStart>
					{season ? (
						<PlayerSeasonHeaderActions
							isCurrentSeason={season.isCurrent}
							currentSeasonId={season.currentSeasonId}
						/>
					) : null}
				</Header>

				{isLoadingSeasonDetail ? (
					<>
						<PlayerSeasonInfoSkeleton />
						<PlayerSeasonClubStatsSkeleton />
						<PlayerMomentsSectionSkeleton />
					</>
				) : seasonDetail && season && player ? (
					<>
						<PlayerSeasonInfo seasonDetail={seasonDetail} />
						<SectionGroup>
							<PlayerSeasonClubStats
								segments={segments}
								isCurrentSeason={season.isCurrent}
							/>
							<PlayerMomentsSection
								playerId={player.id}
								segmentSeasonIds={segmentSeasonIds}
								currentSeasonId={currentSeasonId}
								isCurrentSeason={season.isCurrent}
							/>
						</SectionGroup>
					</>
				) : null}
			</ShellContent>
		</Shell>
	)
}
