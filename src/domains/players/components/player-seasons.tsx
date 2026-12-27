import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import {
	CardList,
	CardListEmpty,
	CardListItem,
} from '@/shared/components/dashboard/card-list'
import { Section, SectionTitle } from '@/shared/components/dashboard/section'
import { seasonQueries } from '../queries/seasons'
import { PlayerSeasonCard } from './cards/player-season-card'
import { PlayerSeasonsSkeleton } from './player-seasons-skeleton'

export function PlayerSeasons({ playerId }: { playerId: string }) {
	const { data: playerSeasons, isLoading: isLoadingPlayerSeasons } = useQuery({
		...seasonQueries.byPlayer(playerId),
		throwOnError: true,
	})

	if (isLoadingPlayerSeasons) {
		return <PlayerSeasonsSkeleton />
	}

	if (!playerSeasons) {
		return null
	}

	return (
		<Section>
			<SectionTitle>Temporadas</SectionTitle>
			{playerSeasons.length > 0 ? (
				<CardList>
					{playerSeasons.map((season) => (
						<CardListItem key={season.id}>
							<Link
								to="/players/seasons/$seasonId"
								params={{ seasonId: season.id }}
							>
								<PlayerSeasonCard
									isCurrent={season.isCurrent}
									title={season.title}
									playerClubName={season.playerClubName}
								/>
							</Link>
						</CardListItem>
					))}
				</CardList>
			) : (
				<CardListEmpty align="left">Nenhuma temporada encontrada</CardListEmpty>
			)}
		</Section>
	)
}
