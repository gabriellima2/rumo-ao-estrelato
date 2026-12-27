import z from 'zod'

import { VALIDATION_MESSAGES } from '@/shared/validation-messages'

const emailSchema = z
	.string()
	.trim()
	.nonempty(VALIDATION_MESSAGES.required)
	.email(VALIDATION_MESSAGES.invalidEmail)

const passwordSchema = z.string().nonempty(VALIDATION_MESSAGES.required)

export const loginFormSchema = z.object({
	email: emailSchema,
	password: passwordSchema,
})

export const signUpFormSchema = z
	.object({
		email: emailSchema,
		password: passwordSchema,
		repeatPassword: passwordSchema,
	})
	.superRefine((value, ctx) => {
		if (
			value.password.length > 0 &&
			value.repeatPassword.length > 0 &&
			value.password !== value.repeatPassword
		) {
			ctx.addIssue({
				code: 'custom',
				message: VALIDATION_MESSAGES.passwordsDoNotMatch,
				path: ['repeatPassword'],
			})
		}
	})

export const forgotPasswordFormSchema = z.object({
	email: emailSchema,
})

export const updatePasswordFormSchema = z.object({
	password: passwordSchema,
})

export type LoginFormValues = z.infer<typeof loginFormSchema>
export type SignUpFormValues = z.infer<typeof signUpFormSchema>
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordFormSchema>
export type UpdatePasswordFormValues = z.infer<typeof updatePasswordFormSchema>
