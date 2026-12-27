import z from 'zod'
import { searchableSelectSchema } from '@/shared/catalog/select'
import { isEmptyString } from '@/shared/utils/validators'
import { VALIDATION_MESSAGES } from '@/shared/validation-messages'
import {
	PLAYER_CLUB_VALIDATIONS,
	PLAYER_VALIDATIONS,
} from '@/domains/players/validations'

export const createPlayerFormSchema = z.object({
	gender: z.string().trim().nonempty(VALIDATION_MESSAGES.required),
	firstName: z
		.string()
		.trim()
		.nonempty(VALIDATION_MESSAGES.required)
		.max(
			PLAYER_VALIDATIONS.firstName.maxLength,
			VALIDATION_MESSAGES.maxLength(PLAYER_VALIDATIONS.firstName.maxLength),
		),
	lastName: z
		.string()
		.trim()
		.nonempty(VALIDATION_MESSAGES.required)
		.max(
			PLAYER_VALIDATIONS.lastName.maxLength,
			VALIDATION_MESSAGES.maxLength(PLAYER_VALIDATIONS.lastName.maxLength),
		),
	country: searchableSelectSchema.refine(
		({ value }) => !isEmptyString(value),
		VALIDATION_MESSAGES.required,
	),
	position: z.string().trim().nonempty(VALIDATION_MESSAGES.required),
	clubName: z
		.string()
		.trim()
		.nonempty(VALIDATION_MESSAGES.required)
		.min(
			PLAYER_CLUB_VALIDATIONS.name.minLength,
			VALIDATION_MESSAGES.minLength(PLAYER_CLUB_VALIDATIONS.name.minLength),
		)
		.max(
			PLAYER_CLUB_VALIDATIONS.name.maxLength,
			VALIDATION_MESSAGES.maxLength(PLAYER_CLUB_VALIDATIONS.name.maxLength),
		),
})
