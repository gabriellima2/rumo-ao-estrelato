import { cn } from '@/shared/lib/utils'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/shared/components/ui/card'
import type { ReactNode } from 'react'

type AuthCardProps = React.ComponentPropsWithoutRef<'div'> & {
	title: string
	description?: ReactNode
	children: ReactNode
}

export function AuthCard({
	title,
	description,
	children,
	className,
	...props
}: AuthCardProps) {
	return (
		<div className={cn('flex flex-col gap-6', className)} {...props}>
			<Card>
				<CardHeader>
					<CardTitle className="text-2xl">{title}</CardTitle>
					{description ? (
						<CardDescription>{description}</CardDescription>
					) : null}
				</CardHeader>
				<CardContent>{children}</CardContent>
			</Card>
		</div>
	)
}
