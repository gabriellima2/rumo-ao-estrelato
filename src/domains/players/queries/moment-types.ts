import { queryOptions } from '@tanstack/react-query'
import { listMomentTypes, listSelectableMomentTypes } from '../api/moment-types'

export const momentTypeQueryKeys = {
	all: ['player-moment-types'] as const,
	list: () => [...momentTypeQueryKeys.all, 'all'] as const,
	selectable: () => [...momentTypeQueryKeys.all, 'selectable'] as const,
}

export const momentTypeQueries = {
	all: () =>
		queryOptions({
			queryKey: momentTypeQueryKeys.list(),
			queryFn: listMomentTypes,
			staleTime: Infinity,
			refetchOnWindowFocus: false,
		}),
	selectable: () =>
		queryOptions({
			queryKey: momentTypeQueryKeys.selectable(),
			queryFn: listSelectableMomentTypes,
			staleTime: Infinity,
			refetchOnWindowFocus: false,
		}),
}
