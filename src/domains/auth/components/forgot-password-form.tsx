import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'

import { EmailInput } from '@/shared/components/inputs/email-input'
import { TextLink } from '@/shared/components/links/text-link'
import { Button } from '@/shared/components/ui/button'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/shared/components/ui/field'
import { Form } from '@/shared/components/ui/form'
import { toast } from '@/shared/components/ui/toast'
import { useAuth } from '../auth-context'
import { forgotPasswordFormSchema } from '../schemas'
import { AuthCard } from './auth-card'
import { AuthFormFooter } from './auth-form-footer'
import type { ForgotPasswordFormValues } from '../schemas'

export function ForgotPasswordForm({
	className,
	...props
}: React.ComponentPropsWithoutRef<'div'>) {
	const { requestPasswordReset } = useAuth()

	const { mutateAsync: requestPasswordResetMutation } = useMutation({
		mutationFn: ({ email }: ForgotPasswordFormValues) =>
			// The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
			requestPasswordReset({
				email,
				redirectTo: 'http://localhost:3000/update-password',
			}),
		onError: (error) => {
			toast.add({
				type: 'error',
				title: error instanceof Error ? error.message : 'Ocorreu um erro',
			})
		},
	})

	const form = useForm({
		defaultValues: {
			email: '',
		},
		validators: {
			onSubmit: forgotPasswordFormSchema,
		},
		onSubmit: async ({ value }) => {
			await requestPasswordResetMutation(value)
		},
	})

	return (
		<form.Subscribe
			selector={(state) => state.isSubmitSuccessful}
			children={(isSubmitSuccessful) => (
				<AuthCard
					title={
						isSubmitSuccessful ? 'Verifique seu e-mail' : 'Resetar sua senha'
					}
					description={
						isSubmitSuccessful
							? 'Instruções para resetar sua senha enviadas'
							: 'Digite seu e-mail e nós lhe enviaremos um link para resetar sua senha'
					}
					className={className}
					{...props}
				>
					{isSubmitSuccessful ? (
						<p className="text-muted-foreground text-sm">
							Se você registrou usando seu e-mail e senha, você receberá um
							e-mail para resetar sua senha.
						</p>
					) : (
						<Form
							onSubmit={form.handleSubmit}
							noValidate
							className="w-full items-stretch gap-0"
						>
							<FieldGroup className="gap-6">
								<form.Field
									name="email"
									children={(field) => {
										const isInvalid =
											field.state.meta.isTouched && !field.state.meta.isValid
										return (
											<Field data-invalid={isInvalid}>
												<FieldLabel htmlFor={field.name}>E-mail</FieldLabel>
												<EmailInput
													id={field.name}
													name={field.name}
													placeholder="exemplo@email.com"
													isInvalid={isInvalid}
													value={field.state.value}
													onBlur={field.handleBlur}
													onValueChange={field.handleChange}
												/>
												<FieldError
													isInvalid={isInvalid}
													errors={field.state.meta.errors}
												/>
											</Field>
										)
									}}
								/>
								<form.Subscribe
									selector={(state) => [state.isSubmitting]}
									children={([isSubmitting]) => (
										<Button
											type="submit"
											className="w-full"
											isLoading={isSubmitting}
										>
											Enviar e-mail de reset
										</Button>
									)}
								/>
							</FieldGroup>
							<AuthFormFooter>
								Já tem uma conta? <TextLink to="/login">Entrar</TextLink>
							</AuthFormFooter>
						</Form>
					)}
				</AuthCard>
			)}
		/>
	)
}
