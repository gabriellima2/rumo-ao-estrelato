import { cn } from '@/shared/lib/utils'
import { Skeleton } from '../ui/skeleton'

export function HeaderTitleSkeleton({
	className,
	...props
}: React.ComponentProps<typeof Skeleton>) {
	return <Skeleton className={cn('h-7 w-40 md:h-8', className)} {...props} />
}
