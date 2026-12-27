import z from 'zod'

import { VALIDATION_MESSAGES } from '@/shared/validation-messages'
import { CompetitionTypes } from '../../catalog/competition-types'
import { AchievementTypes } from '../../catalog/achievement-types'
import {
	averageRatingStat,
	nonNegativeStat,
} from '../../validation/stat-field-zod'

export const achievementItemSchema = z.object({
	name: z.string().trim().nonempty(VALIDATION_MESSAGES.required),
	achievementType: z.enum(Object.values(AchievementTypes)),
	competitionType: z.enum(Object.values(CompetitionTypes)).nullable(),
})

export const statsStepSchema = z.object({
	appearances: nonNegativeStat(),
	goals: nonNegativeStat(),
	assists: nonNegativeStat(),
	cleanSheets: nonNegativeStat(),
	yellowCards: nonNegativeStat(),
	redCards: nonNegativeStat(),
	averageRating: averageRatingStat(),
})

export const achievementsStepSchema = z.object({
	wonAchievements: z.boolean(),
	achievements: z.array(achievementItemSchema),
})

export type AchievementItemValues = z.infer<typeof achievementItemSchema>
export type SeasonStatsFormValues = z.infer<typeof statsStepSchema>
