import { averageRatingMask } from '@/shared/utils/masks'
import { Input } from '../ui/input'

export function AverageRatingInput(
	props: Omit<
		React.ComponentProps<typeof Input>,
		'type' | 'inputMode' | 'mask'
	>,
) {
	return (
		<Input
			{...props}
			type="text"
			mask={averageRatingMask}
			inputMode="decimal"
		/>
	)
}
