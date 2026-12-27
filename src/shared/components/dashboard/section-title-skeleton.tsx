import { cn } from '@/shared/lib/utils'
import { Skeleton } from '../ui/skeleton'

export function SectionTitleSkeleton({
	className,
	...props
}: React.ComponentProps<typeof Skeleton>) {
	return <Skeleton className={cn('h-7 w-48', className)} {...props} />
}
