import { ChoiceChip } from '@/shared/components/ui/chip'
import { cn } from '@/shared/lib/utils'
import { PlayerMomentTypeIcon } from './player-moment-type-icon'
import type { PlayerMomentType } from '../types'

type PlayerMomentTypePickerProps = {
	types: PlayerMomentType[]
	value: string
	onChange: (typeId: string) => void
}

export function PlayerMomentTypePicker({
	types,
	value,
	onChange,
}: PlayerMomentTypePickerProps) {
	return (
		<div className="flex flex-wrap gap-2">
			{types.map((type) => {
				const isSelected = value === type.id

				return (
					<ChoiceChip
						key={type.id}
						selected={isSelected}
						onClick={() => onChange(type.id)}
						className={cn(
							'flex items-center gap-2',
							isSelected
								? 'border-transparent text-white'
								: 'border-border bg-background text-foreground hover:bg-muted',
						)}
						style={isSelected ? { backgroundColor: type.color } : undefined}
					>
						<PlayerMomentTypeIcon
							icon={type.icon}
							className="size-4"
							style={isSelected ? undefined : { color: type.color }}
						/>
						{type.name}
					</ChoiceChip>
				)
			})}
		</div>
	)
}
