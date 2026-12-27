import { queryOptions } from '@tanstack/react-query'
import { createPlayerCareer, getPlayerById, listPlayers } from '../api/players'

export const playerQueryKeys = {
	all: ['players'] as const,
	byId: (id: string) => [...playerQueryKeys.all, id] as const,
}

export const playerQueries = {
	all: () =>
		queryOptions({
			queryKey: playerQueryKeys.all,
			queryFn: listPlayers,
			refetchOnWindowFocus: false,
		}),
	byId: (id: string) =>
		queryOptions({
			queryKey: playerQueryKeys.byId(id),
			queryFn: () => getPlayerById(id),
			refetchOnWindowFocus: false,
		}),
}

export const playerMutations = {
	create: createPlayerCareer,
}
