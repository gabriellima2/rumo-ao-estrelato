import { queryOptions } from '@tanstack/react-query'
import { listCountriesOptions } from '../api/countries'

export const countryQueryKeys = {
	options: ['countries-options'] as const,
}

export const countryQueries = {
	options: () =>
		queryOptions({
			queryKey: countryQueryKeys.options,
			queryFn: listCountriesOptions,
			staleTime: Infinity,
			refetchOnWindowFocus: false,
		}),
}
