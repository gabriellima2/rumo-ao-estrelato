import { queryOptions } from '@tanstack/react-query'
import {
	finalizeSeason,
	getCareerSummary,
	getSeasonDetail,
	listSeasonsByPlayer,
	transferSeason,
} from '../api/seasons'

export const seasonQueryKeys = {
	byPlayer: (playerId: string) => ['player-seasons', playerId] as const,
	detail: (seasonId: string) => ['season-detail', seasonId] as const,
	details: ['season-detail'] as const,
	byPlayers: ['player-seasons'] as const,
	careerSummary: (playerId: string) =>
		['player-career-summary', playerId] as const,
	careerSummaries: ['player-career-summary'] as const,
}

export const seasonQueries = {
	byPlayer: (playerId: string) =>
		queryOptions({
			queryKey: seasonQueryKeys.byPlayer(playerId),
			queryFn: () => listSeasonsByPlayer(playerId),
			refetchOnWindowFocus: false,
		}),
	detail: (seasonId: string) =>
		queryOptions({
			queryKey: seasonQueryKeys.detail(seasonId),
			queryFn: () => getSeasonDetail(seasonId),
			refetchOnWindowFocus: false,
		}),
	careerSummary: (playerId: string) =>
		queryOptions({
			queryKey: seasonQueryKeys.careerSummary(playerId),
			queryFn: () => getCareerSummary(playerId),
			refetchOnWindowFocus: false,
		}),
}

export const seasonMutations = {
	finalize: finalizeSeason,
	transfer: transferSeason,
}
