import {
	toNonNegativeInteger,
	toSeasonAverageRating,
} from '@/shared/utils/converters'
import type {
	SeasonAchievementInput,
	SeasonStatsInput,
} from '../../api/types/seasons'
import type { AchievementItemValues, SeasonStatsFormValues } from './schema'

export function toSeasonStatsInput(
	value: SeasonStatsFormValues,
): SeasonStatsInput {
	return {
		appearances: toNonNegativeInteger(value.appearances),
		goals: toNonNegativeInteger(value.goals),
		assists: toNonNegativeInteger(value.assists),
		cleanSheets: toNonNegativeInteger(value.cleanSheets),
		yellowCards: toNonNegativeInteger(value.yellowCards),
		redCards: toNonNegativeInteger(value.redCards),
		averageRating: toSeasonAverageRating(value.averageRating),
	}
}

export function toSeasonAchievementsInput(
	achievements: AchievementItemValues[],
): SeasonAchievementInput[] {
	return achievements.map(({ name, achievementType, competitionType }) => ({
		name,
		achievementType,
		competitionType,
	}))
}
