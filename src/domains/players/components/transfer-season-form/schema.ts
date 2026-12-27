import z from 'zod'

import { VALIDATION_MESSAGES } from '@/shared/validation-messages'
import { achievementsStepSchema, statsStepSchema } from '../season-form/schema'

const newClubStepSchema = z.object({
	newClubName: z
		.string()
		.trim()
		.nonempty(VALIDATION_MESSAGES.required)
		.min(2, VALIDATION_MESSAGES.minLength(2)),
})

export const transferSeasonFormSchema = statsStepSchema
	.merge(achievementsStepSchema)
	.merge(newClubStepSchema)

export const TRANSFER_SEASON_STEP_SCHEMAS = {
	stats: statsStepSchema,
	achievements: achievementsStepSchema,
	'new-club': newClubStepSchema,
} as const

export type TransferSeasonFormValues = z.infer<typeof transferSeasonFormSchema>
export type { AchievementItemValues } from '../season-form/schema'
