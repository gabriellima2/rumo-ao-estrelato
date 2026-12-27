import { cn } from '@/shared/lib/utils'

type ChoiceChipProps = React.ComponentProps<'button'> & {
	selected?: boolean
}

export function ChoiceChip({
	selected,
	className,
	type = 'button',
	...props
}: ChoiceChipProps) {
	return (
		<button
			type={type}
			aria-pressed={selected}
			className={cn(
				'rounded-full border px-3 py-1.5 text-sm font-medium transition-colors',
				className,
			)}
			{...props}
		/>
	)
}
