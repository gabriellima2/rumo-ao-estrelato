import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { seasonQueries } from '@/domains/players/queries/seasons'
import { FinalizeSeasonForm } from '@/domains/players/components/finalize-season-form'
import { SeasonFormSkeleton } from '@/domains/players/components/season-form/skeleton'
import { BackButton } from '@/shared/components/buttons/back-button'
import {
	Header,
	HeaderStart,
	HeaderTitle,
} from '@/shared/components/dashboard/header'
import { HeaderTitleSkeleton } from '@/shared/components/dashboard/header-title-skeleton'
import { Shell, ShellContent } from '@/shared/components/dashboard/shell'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute(
	'/_protected/players/seasons/$seasonId/finalize',
)({
	head: getRouteHead('Finalizar temporada'),
	component: RouteComponent,
})

function RouteComponent() {
	const { seasonId } = Route.useParams()

	const { data: seasonDetail, isLoading } = useQuery({
		...seasonQueries.detail(seasonId),
		throwOnError: true,
	})

	const title = seasonDetail
		? seasonDetail.season.isCurrent
			? 'Finalizar temporada'
			: 'Esta temporada não pode ser finalizada'
		: 'Temporada não encontrada'

	return (
		<Shell>
			<ShellContent>
				<Header>
					<HeaderStart>
						<BackButton to="/players/seasons/$seasonId" params={{ seasonId }} />
						{isLoading ? (
							<HeaderTitleSkeleton />
						) : (
							<HeaderTitle>{title}</HeaderTitle>
						)}
					</HeaderStart>
				</Header>

				{isLoading ? (
					<SeasonFormSkeleton />
				) : seasonDetail ? (
					<FinalizeSeasonForm
						seasonId={seasonId}
						currentClubName={seasonDetail.club.name}
					/>
				) : null}
			</ShellContent>
		</Shell>
	)
}
