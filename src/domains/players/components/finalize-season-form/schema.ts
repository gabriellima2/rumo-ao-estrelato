import z from 'zod'

import { VALIDATION_MESSAGES } from '@/shared/validation-messages'
import { achievementsStepSchema, statsStepSchema } from '../season-form/schema'

const nextSeasonStepSchema = z
	.object({
		stayedAtClub: z.boolean(),
		newClubName: z.string().trim(),
	})
	.superRefine((value, ctx) => {
		if (value.stayedAtClub) return

		if (!value.newClubName) {
			ctx.addIssue({
				code: 'custom',
				message: VALIDATION_MESSAGES.required,
				path: ['newClubName'],
			})
			return
		}

		if (value.newClubName.length < 2) {
			ctx.addIssue({
				code: 'custom',
				message: VALIDATION_MESSAGES.minLength(2),
				path: ['newClubName'],
			})
		}
	})

export const finalizeSeasonFormSchema = statsStepSchema
	.merge(achievementsStepSchema)
	.merge(nextSeasonStepSchema)

export const FINALIZE_SEASON_STEP_SCHEMAS = {
	stats: statsStepSchema,
	achievements: achievementsStepSchema,
	'next-season': nextSeasonStepSchema,
} as const

export type FinalizeSeasonFormValues = z.infer<typeof finalizeSeasonFormSchema>
export type { AchievementItemValues } from '../season-form/schema'
