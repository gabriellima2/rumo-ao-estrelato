import { cn } from '@/shared/lib/utils'
import { Skeleton } from './skeleton'

export function CardSkeleton({
	className,
	...props
}: React.ComponentProps<typeof Skeleton>) {
	return <Skeleton className={cn('h-19.5', className)} {...props} />
}
