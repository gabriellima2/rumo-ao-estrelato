import { ChevronRightIcon } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/shared/components/ui/card'
import type { ReactNode } from 'react'

type NavigationCardProps = {
	title: ReactNode
	description?: ReactNode
	className?: string
}

export function NavigationCard({
	title,
	description,
	className,
}: NavigationCardProps) {
	return (
		<Card
			className={cn(
				'flex flex-row items-center justify-between gap-4',
				className,
			)}
		>
			<CardHeader className="flex-1">
				<CardTitle>{title}</CardTitle>
				{description ? <CardDescription>{description}</CardDescription> : null}
			</CardHeader>
			<CardContent>
				<ChevronRightIcon aria-hidden />
			</CardContent>
		</Card>
	)
}
