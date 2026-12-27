import { queryOptions } from '@tanstack/react-query'
import {
	createMoment,
	listMomentsBySeason,
	listMomentsBySeasonIds,
} from '../api/moments'

export const momentQueryKeys = {
	all: ['player-moments'] as const,
	bySeason: (seasonId: string) => [...momentQueryKeys.all, seasonId] as const,
	bySeasonIds: (seasonIds: string[]) =>
		[...momentQueryKeys.all, seasonIds] as const,
}

export const momentQueries = {
	bySeason: (seasonId: string) =>
		queryOptions({
			queryKey: momentQueryKeys.bySeason(seasonId),
			queryFn: () => listMomentsBySeason(seasonId),
			refetchOnWindowFocus: false,
		}),
	bySeasonIds: (seasonIds: string[]) =>
		queryOptions({
			queryKey: momentQueryKeys.bySeasonIds(seasonIds),
			queryFn: () => listMomentsBySeasonIds(seasonIds),
			enabled: seasonIds.length > 0,
			refetchOnWindowFocus: false,
		}),
}

export const momentMutations = {
	create: createMoment,
}
