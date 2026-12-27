import { formOptions } from '@tanstack/react-form'
import type { AchievementItemValues } from './schema'

export const seasonFormBaseDefaultValues = {
	appearances: '',
	goals: '',
	assists: '',
	cleanSheets: '',
	yellowCards: '',
	redCards: '',
	averageRating: '',
	wonAchievements: false,
	achievements: [] as AchievementItemValues[],
}

export const seasonFormBaseOpts = formOptions({
	defaultValues: seasonFormBaseDefaultValues,
})
