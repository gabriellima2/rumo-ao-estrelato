import { useQuery } from '@tanstack/react-query'
import { Link } from '@tanstack/react-router'
import {
	CardList,
	CardListEmpty,
	CardListItem,
} from '@/shared/components/dashboard/card-list'
import { CardListSkeleton } from '@/shared/components/dashboard/card-list-skeleton'
import { playerQueries } from '../queries/players'
import { PlayerCard } from './cards/player-card'

export function PlayersList() {
	const { data: players, isLoading: isLoadingPlayers } = useQuery({
		...playerQueries.all(),
		throwOnError: true,
	})

	return (
		<>
			{isLoadingPlayers ? (
				<CardListSkeleton count={4} />
			) : players ? (
				players.length > 0 ? (
					<CardList>
						{players.map((player) => (
							<CardListItem key={player.id}>
								<Link
									to="/players/$playerId"
									title={`Ver jogador ${player.first_name} ${player.last_name}`}
									params={{ playerId: player.id }}
								>
									<PlayerCard
										firstName={player.first_name}
										lastName={player.last_name}
										position={player.position}
									/>
								</Link>
							</CardListItem>
						))}
					</CardList>
				) : (
					<CardListEmpty>
						Você ainda não possui nenhum jogador cadastrado. Clique no botão
						acima para adicionar um novo jogador
					</CardListEmpty>
				)
			) : null}
		</>
	)
}
