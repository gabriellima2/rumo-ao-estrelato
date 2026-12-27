import { CardSkeleton } from '../ui/card-skeleton'

export function CardListSkeleton({ count = 4 }: { count?: number }) {
	return (
		<div className="space-y-4" aria-busy="true">
			{Array.from({ length: count }, (_, i) => (
				<CardSkeleton key={i} />
			))}
		</div>
	)
}
