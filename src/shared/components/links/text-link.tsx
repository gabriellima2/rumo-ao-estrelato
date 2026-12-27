import { Link } from '@tanstack/react-router'
import { cn } from '@/shared/lib/utils'
import type { LinkComponentProps } from '@tanstack/react-router'

export function TextLink({ className, ...props }: LinkComponentProps) {
	return (
		<Link
			className={cn('underline underline-offset-4', className)}
			{...props}
		/>
	)
}
