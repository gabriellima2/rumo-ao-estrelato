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
import { loginFormSchema } from '../schemas'
import { AuthCard } from './auth-card'
import { AuthFormFooter } from './auth-form-footer'
import type { LoginFormValues } from '../schemas'

export function LoginForm({
	className,
	...props
}: React.ComponentPropsWithoutRef<'div'>) {
	const { signIn } = useAuth()

	const { mutateAsync: signInMutation } = useMutation({
		mutationFn: (value: LoginFormValues) => signIn(value),
		onSuccess: () => {
			// Follow the `next` query parameter if it is a same-origin relative path, e.g. when
			// the OAuth consent screen sent the user here to sign in first. It may point outside
			// the typed route tree, so it needs a full navigation.
			const next = new URLSearchParams(window.location.search).get('next')
			window.location.assign(safeNextPath(next, '/players'))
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
		},
		validators: {
			onSubmit: loginFormSchema,
		},
		onSubmit: async ({ value }) => {
			await signInMutation(value)
		},
	})

	return (
		<AuthCard title="Entrar" className={className} {...props}>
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
									<div className="flex items-center">
										<FieldLabel htmlFor={field.name}>Senha</FieldLabel>
										<TextLink
											to="/forgot-password"
											className="ml-auto inline-block text-sm no-underline hover:underline"
										>
											Esqueceu sua senha?
										</TextLink>
									</div>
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
					<form.Subscribe
						selector={(state) => [state.isSubmitting]}
						children={([isSubmitting]) => (
							<Button type="submit" className="w-full" isLoading={isSubmitting}>
								Entrar
							</Button>
						)}
					/>
				</FieldGroup>
				<AuthFormFooter>
					Não tem uma conta?{' '}
					<TextLink to="/sign-up" search>
						Criar conta
					</TextLink>
				</AuthFormFooter>
			</Form>
		</AuthCard>
	)
}
