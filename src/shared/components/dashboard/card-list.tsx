import { cn } from '@/shared/lib/utils'

export function CardList({ className, ...props }: React.ComponentProps<'ul'>) {
	return <ul className={cn('space-y-4', className)} {...props} />
}

export function CardListItem({
	className,
	...props
}: React.ComponentProps<'li'>) {
	return <li className={cn(className)} {...props} />
}

export function CardListEmpty({
	children,
	align = 'center',
}: {
	children: React.ReactNode
	align?: 'center' | 'left'
}) {
	return (
		<p
			className={cn('text-muted-foreground max-w-xl', {
				'text-left': align === 'left',
				'mx-auto text-center': align === 'center',
			})}
			role="status"
		>
			{children}
		</p>
	)
}
