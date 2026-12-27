import { ChevronDown } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/shared/components/ui/card'
import type { ReactNode } from 'react'

type ExpandableCardProps = {
	title: ReactNode
	description?: ReactNode
	isExpanded: boolean
	onToggle: () => void
	titleClassName?: string
	cardClassName?: string
	children?: ReactNode
}

export function ExpandableCard({
	title,
	description,
	isExpanded,
	onToggle,
	titleClassName,
	cardClassName,
	children,
}: ExpandableCardProps) {
	return (
		<>
			<button
				type="button"
				className="w-full text-left"
				onClick={onToggle}
				aria-expanded={isExpanded}
			>
				<Card
					className={cn(
						'flex flex-row items-center justify-between gap-4',
						cardClassName,
						isExpanded && 'border-primary/40',
					)}
				>
					<CardHeader className="flex-1">
						<CardTitle className={titleClassName}>{title}</CardTitle>
						{description ? (
							<CardDescription>{description}</CardDescription>
						) : null}
					</CardHeader>
					<CardContent>
						<ChevronDown
							className={cn(
								'transition-transform duration-200',
								isExpanded && 'rotate-180',
							)}
						/>
					</CardContent>
				</Card>
			</button>
			{isExpanded ? children : null}
		</>
	)
}
