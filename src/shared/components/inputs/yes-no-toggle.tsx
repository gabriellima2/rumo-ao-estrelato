import { cn } from '@/shared/lib/utils'
import { ChoiceChip } from '../ui/chip'

type YesNoToggleProps = {
	value: boolean
	onChange: (value: boolean) => void
	yesLabel?: string
	noLabel?: string
}

export function YesNoToggle({
	value,
	onChange,
	yesLabel = 'Sim',
	noLabel = 'Não',
}: YesNoToggleProps) {
	return (
		<div className="flex gap-2">
			<ChoiceChip
				selected={value}
				onClick={() => onChange(true)}
				className={cn(
					'flex-1 rounded-lg px-4 py-3',
					value
						? 'border-primary bg-primary/10 text-primary'
						: 'border-border hover:bg-muted',
				)}
			>
				{yesLabel}
			</ChoiceChip>
			<ChoiceChip
				selected={!value}
				onClick={() => onChange(false)}
				className={cn(
					'flex-1 rounded-lg px-4 py-3',
					!value
						? 'border-primary bg-primary/10 text-primary'
						: 'border-border hover:bg-muted',
				)}
			>
				{noLabel}
			</ChoiceChip>
		</div>
	)
}
