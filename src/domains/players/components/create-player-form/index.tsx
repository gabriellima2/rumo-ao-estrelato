import { useRouter } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { useMutation } from '@tanstack/react-query'
import { SaveIcon } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/shared/components/ui/field'
import { TextInput } from '@/shared/components/inputs/text-input'
import { EMPTY_SEARCHABLE_SELECT_OPTION } from '@/shared/catalog/select'
import { toast } from '@/shared/components/ui/toast'
import { CountrySelect } from '@/shared/components/selects/country-select'
import { GenderSelect } from '@/shared/components/selects/gender-select'
import { playerMutations } from '@/domains/players/queries/players'
import { Form } from '@/shared/components/ui/form'
import { PlayerPositionSelect } from '../player-position-select'
import { createPlayerFormSchema } from './schema'
import type { Gender } from '@/shared/catalog/genders'
import type { PlayerPosition } from '@/domains/players/catalog/positions'

export function CreatePlayerForm() {
	const { navigate } = useRouter()
	const { mutateAsync: createPlayer } = useMutation({
		mutationFn: playerMutations.create,
		onSuccess: () => {
			toast.add({
				type: 'success',
				title: 'Jogador adicionado com sucesso!',
			})
			navigate({ to: '/players' })
		},
		onError: () => {
			toast.add({
				type: 'error',
				title: 'Erro ao adicionar jogador',
			})
		},
	})

	const form = useForm({
		defaultValues: {
			gender: '',
			firstName: '',
			lastName: '',
			country: EMPTY_SEARCHABLE_SELECT_OPTION,
			position: '',
			clubName: '',
		},
		validators: {
			onSubmit: createPlayerFormSchema,
		},
		onSubmit: ({ value }) =>
			createPlayer({
				gender: value.gender as Gender,
				firstName: value.firstName,
				lastName: value.lastName,
				countryId: value.country.value,
				position: value.position as PlayerPosition,
				clubName: value.clubName,
			}),
	})

	return (
		<Form onSubmit={form.handleSubmit}>
			<FieldGroup>
				<form.Field
					name="firstName"
					children={(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Nome</FieldLabel>
								<TextInput
									id={field.name}
									name={field.name}
									isInvalid={isInvalid}
									value={field.state.value}
									onBlur={field.handleBlur}
									onValueChange={field.handleChange}
									placeholder="Ex: João"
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
					name="lastName"
					children={(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Sobrenome</FieldLabel>
								<TextInput
									id={field.name}
									name={field.name}
									isInvalid={isInvalid}
									value={field.state.value}
									onBlur={field.handleBlur}
									onValueChange={field.handleChange}
									placeholder="Ex: Silva"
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
					name="gender"
					children={(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Gênero</FieldLabel>
								<GenderSelect
									id={field.name}
									name={field.name}
									aria-invalid={isInvalid}
									value={field.state.value}
									onValueChange={field.handleChange}
									onBlur={field.handleBlur}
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
					name="country"
					children={(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>País</FieldLabel>
								<CountrySelect
									id={field.name}
									name={field.name}
									aria-invalid={isInvalid}
									value={field.state.value}
									onValueChange={field.handleChange}
									onBlur={field.handleBlur}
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
					name="position"
					children={(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Posição</FieldLabel>
								<PlayerPositionSelect
									id={field.name}
									name={field.name}
									aria-invalid={isInvalid}
									value={field.state.value}
									onValueChange={field.handleChange}
									onBlur={field.handleBlur}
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
					name="clubName"
					children={(field) => {
						const isInvalid =
							field.state.meta.isTouched && !field.state.meta.isValid
						return (
							<Field data-invalid={isInvalid}>
								<FieldLabel htmlFor={field.name}>Clube</FieldLabel>
								<TextInput
									id={field.name}
									name={field.name}
									isInvalid={isInvalid}
									value={field.state.value}
									onBlur={field.handleBlur}
									onValueChange={field.handleChange}
									placeholder="Ex: Santos"
								/>
								<FieldError
									isInvalid={isInvalid}
									errors={field.state.meta.errors}
								/>
							</Field>
						)
					}}
				/>
			</FieldGroup>
			<form.Subscribe
				selector={(state) => [state.isSubmitting]}
				children={([isSubmitting]) => (
					<Button
						type="submit"
						isLoading={isSubmitting}
						leftIcon={<SaveIcon aria-hidden />}
					>
						Salvar
					</Button>
				)}
			/>
		</Form>
	)
}
