import { useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'

import { safeNextPath } from '@/lib/safe-next-path'
import { EmailInput } from '@/shared/components/inputs/email-input'
import { PasswordInput } from '@/shared/components/inputs/password-input'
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
import { signUpFormSchema } from '../schemas'
import { AuthCard } from './auth-card'
import { AuthFormFooter } from './auth-form-footer'
import type { SignUpFormValues } from '../schemas'

type SignUpMutationInput = SignUpFormValues & {
	next: string
}

export function SignUpForm({
	className,
	...props
}: React.ComponentPropsWithoutRef<'div'>) {
	const { signUp } = useAuth()
	const navigate = useNavigate()

	const { mutateAsync: signUpMutation } = useMutation({
		mutationFn: ({ email, password, next }: SignUpMutationInput) =>
			signUp({
				email,
				password,
				emailRedirectTo: `${window.location.origin}${next}`,
			}),
		onSuccess: async ({ hasSession }, { next }) => {
			if (hasSession) {
				window.location.assign(next)
			} else {
				await navigate({ to: '/sign-up-success' })
			}
		},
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
			password: '',
			repeatPassword: '',
		},
		validators: {
			onSubmit: signUpFormSchema,
		},
		onSubmit: async ({ value }) => {
			const next = safeNextPath(
				new URLSearchParams(window.location.search).get('next'),
				'/players',
			)
			await signUpMutation({ ...value, next })
		},
	})

	return (
		<AuthCard title="Criar conta" className={className} {...props}>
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
					<form.Field
						name="password"
						children={(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor={field.name}>Senha</FieldLabel>
									<PasswordInput
										id={field.name}
										name={field.name}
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
					<form.Field
						name="repeatPassword"
						children={(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor="repeat-password">
										Repetir senha
									</FieldLabel>
									<PasswordInput
										id="repeat-password"
										name={field.name}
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
							<Button type="submit" className="w-full" isLoading={isSubmitting}>
								Criar conta
							</Button>
						)}
					/>
				</FieldGroup>
				<AuthFormFooter>
					Já tem uma conta?{' '}
					<TextLink to="/login" search>
						Entrar
					</TextLink>
				</AuthFormFooter>
			</Form>
		</AuthCard>
	)
}
