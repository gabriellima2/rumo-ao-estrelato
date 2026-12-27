import { cn } from '@/shared/lib/utils'
import { Skeleton } from './skeleton'
import type { VariantProps } from 'class-variance-authority'
import type { buttonVariants } from './button'

export function ButtonSkeleton({
	size = 'default',
	className,
}: {
	size?: VariantProps<typeof buttonVariants>['size']
	className?: string
}) {
	return (
		<Skeleton
			className={cn(
				{
					'h-6 w-14 rounded-[min(var(--radius-md),10px)]': size === 'xs',
					'h-7 w-16 rounded-[min(var(--radius-md),12px)]': size === 'sm',
					'h-8 w-20': size === 'default',
					'h-9 w-24': size === 'lg',
					'size-6 rounded-[min(var(--radius-md),10px)]': size === 'icon-xs',
					'size-7 rounded-[min(var(--radius-md),12px)]': size === 'icon-sm',
					'size-8': size === 'icon',
					'size-9': size === 'icon-lg',
				},
				className,
			)}
		/>
	)
}
