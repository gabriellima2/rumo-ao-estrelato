import z from 'zod'

import { VALIDATION_MESSAGES } from '@/shared/validation-messages'

export const playerMomentFormSchema = z.object({
	playerMomentTypeId: z.string().trim().nonempty(VALIDATION_MESSAGES.required),
	title: z
		.string()
		.trim()
		.nonempty(VALIDATION_MESSAGES.required)
		.max(80, VALIDATION_MESSAGES.maxLength(80)),
	description: z.string().trim().max(500, VALIDATION_MESSAGES.maxLength(500)),
})
