import { useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'

import { PasswordInput } from '@/shared/components/inputs/password-input'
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
import { updatePasswordFormSchema } from '../schemas'
import { AuthCard } from './auth-card'
import type { UpdatePasswordFormValues } from '../schemas'

export function UpdatePasswordForm({
	className,
	...props
}: React.ComponentPropsWithoutRef<'div'>) {
	const { updatePassword } = useAuth()
	const navigate = useNavigate()

	const { mutateAsync: updatePasswordMutation } = useMutation({
		mutationFn: ({ password }: UpdatePasswordFormValues) =>
			updatePassword(password),
		onSuccess: async () => {
			// Update this route to redirect to an authenticated route. The user already has an active session.
			await navigate({ to: '/players' })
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
			password: '',
		},
		validators: {
			onSubmit: updatePasswordFormSchema,
		},
		onSubmit: async ({ value }) => {
			await updatePasswordMutation(value)
		},
	})

	return (
		<AuthCard title="Resetar sua senha" className={className} {...props}>
			<Form
				onSubmit={form.handleSubmit}
				noValidate
				className="w-full items-stretch gap-0"
			>
				<FieldGroup className="gap-6">
					<form.Field
						name="password"
						children={(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor={field.name}>Nova senha</FieldLabel>
									<PasswordInput
										id={field.name}
										name={field.name}
										placeholder="Nova senha"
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
								Salvar nova senha
							</Button>
						)}
					/>
				</FieldGroup>
			</Form>
		</AuthCard>
	)
}
