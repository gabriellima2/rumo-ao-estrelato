import { X } from 'lucide-react'
import { TextInput } from '@/shared/components/inputs/text-input'
import { Button } from '@/shared/components/ui/button'
import { ChoiceChip } from '@/shared/components/ui/chip'
import {
	ACHIEVEMENT_TYPE_LABELS,
	AchievementTypes,
} from '../../catalog/achievement-types'
import { COMPETITION_TYPE_OPTIONS } from '../../catalog/competition-types'
import { seasonFormBaseOpts } from './form-options'
import { useTypedAppFormContext } from './form-hook'
import { useFieldContext } from './form-context'
import type { AchievementItemValues } from './schema'

export function AchievementsField() {
	return (
		<div className="space-y-4">
			<AchievementQuickAddButtons />
			<AchievementsList />
		</div>
	)
}

function AchievementQuickAddButtons() {
	const field = useFieldContext<AchievementItemValues[]>()

	return (
		<div className="flex flex-wrap gap-2">
			{COMPETITION_TYPE_OPTIONS.map(({ value, label }) => (
				<ChoiceChip
					key={value}
					onClick={() =>
						field.pushValue({
							achievementType: AchievementTypes.Competition,
							competitionType: value,
							name: label,
						})
					}
					className="border-border hover:border-primary hover:bg-primary/5"
				>
					{label}
				</ChoiceChip>
			))}
			<ChoiceChip
				onClick={() =>
					field.pushValue({
						achievementType: AchievementTypes.IndividualAward,
						competitionType: null,
						name: ACHIEVEMENT_TYPE_LABELS[AchievementTypes.IndividualAward],
					})
				}
				className="border-border hover:border-primary hover:bg-primary/5"
			>
				{ACHIEVEMENT_TYPE_LABELS[AchievementTypes.IndividualAward]}
			</ChoiceChip>
		</div>
	)
}

function AchievementsList() {
	const field = useFieldContext<AchievementItemValues[]>()
	const form = useTypedAppFormContext(seasonFormBaseOpts)

	if (field.state.value.length === 0) {
		return (
			<p className="text-muted-foreground text-sm">
				Nenhum título adicionado ainda.
			</p>
		)
	}

	return (
		<ul className="space-y-2">
			{field.state.value.map((_, index) => (
				<li
					key={index}
					className="flex items-center gap-2 rounded-lg border p-2"
				>
					<form.AppField name={`achievements[${index}].name`}>
						{(subField) => (
							<TextInput
								value={subField.state.value}
								onValueChange={subField.handleChange}
								onBlur={subField.handleBlur}
								className="flex-1"
							/>
						)}
					</form.AppField>
					<Button
						type="button"
						variant="ghost"
						size="icon-sm"
						title="Remover"
						onClick={() => field.removeValue(index)}
					>
						<X />
					</Button>
				</li>
			))}
		</ul>
	)
}
