import { useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { playerQueries } from '@/domains/players/queries/players'
import { Shell, ShellContent } from '@/shared/components/dashboard/shell'
import {
	Header,
	HeaderStart,
	HeaderTitle,
} from '@/shared/components/dashboard/header'
import { HeaderTitleSkeleton } from '@/shared/components/dashboard/header-title-skeleton'
import { BackButton } from '@/shared/components/buttons/back-button'
import { PlayerCareerSummary } from '@/domains/players/components/player-career-summary'
import { CareerSummarySkeleton } from '@/domains/players/components/player-career-summary-skeleton'
import { PlayerSeasons } from '@/domains/players/components/player-seasons'
import { PlayerSeasonsSkeleton } from '@/domains/players/components/player-seasons-skeleton'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_protected/players/$playerId')({
	head: getRouteHead('Jogador'),
	component: RouteComponent,
})

function RouteComponent() {
	const { playerId } = Route.useParams()

	const { data: player, isLoading: isLoadingPlayer } = useQuery({
		...playerQueries.byId(playerId),
		throwOnError: true,
	})

	return (
		<Shell>
			<ShellContent>
				<Header>
					<HeaderStart>
						<BackButton to="/players" />
						{isLoadingPlayer ? (
							<HeaderTitleSkeleton />
						) : (
							<HeaderTitle>
								{player
									? `${player.first_name} ${player.last_name}`
									: 'Jogador não encontrado'}
							</HeaderTitle>
						)}
					</HeaderStart>
				</Header>

				{isLoadingPlayer ? (
					<>
						<CareerSummarySkeleton />
						<PlayerSeasonsSkeleton />
					</>
				) : player ? (
					<>
						<PlayerCareerSummary playerId={playerId} />
						<PlayerSeasons playerId={playerId} />
					</>
				) : null}
			</ShellContent>
		</Shell>
	)
}
