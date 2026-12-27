import z from 'zod'

import { parseDecimalBR } from '@/shared/utils/converters'
import { VALIDATION_MESSAGES } from '@/shared/validation-messages'

function refineNonNegativeStat(value: string, ctx: z.RefinementCtx) {
	if (!value.trim()) {
		ctx.addIssue({ code: 'custom', message: VALIDATION_MESSAGES.required })
		return
	}

	const parsed = Number(value)
	if (Number.isNaN(parsed) || !Number.isInteger(parsed) || parsed < 0) {
		ctx.addIssue({ code: 'custom', message: VALIDATION_MESSAGES.invalidValue })
	}
}

function refineAverageRatingStat(value: string, ctx: z.RefinementCtx) {
	if (!value.trim()) {
		ctx.addIssue({ code: 'custom', message: VALIDATION_MESSAGES.required })
		return
	}

	const rating = parseDecimalBR(value)
	if (Number.isNaN(rating)) {
		ctx.addIssue({ code: 'custom', message: VALIDATION_MESSAGES.invalidValue })
		return
	}
	if (rating < 0) {
		ctx.addIssue({
			code: 'custom',
			message: VALIDATION_MESSAGES.minValue(0),
		})
	}
	if (rating > 10) {
		ctx.addIssue({
			code: 'custom',
			message: VALIDATION_MESSAGES.maxValue(10),
		})
	}
}

export function nonNegativeStat() {
	return z
		.string()
		.superRefine((value, ctx) => refineNonNegativeStat(value, ctx))
}

export function averageRatingStat() {
	return z
		.string()
		.superRefine((value, ctx) => refineAverageRatingStat(value, ctx))
}
