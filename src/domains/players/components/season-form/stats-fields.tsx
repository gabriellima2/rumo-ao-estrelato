import { AverageRatingInput } from '@/shared/components/inputs/average-rating-input'
import { NumberInput } from '@/shared/components/inputs/number-input'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/shared/components/ui/field'
import { useTypedAppFormContext } from './form-hook'
import { seasonFormBaseOpts } from './form-options'

export function StatsFields() {
	const form = useTypedAppFormContext(seasonFormBaseOpts)

	return (
		<FieldGroup className="grid gap-4 sm:grid-cols-2">
			<form.Field
				name="appearances"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>Jogos</FieldLabel>
							<NumberInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0"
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
				name="goals"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>Gols</FieldLabel>
							<NumberInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0"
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
				name="assists"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>Assistências</FieldLabel>
							<NumberInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0"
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
				name="cleanSheets"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>
								Jogos sem sofrer gols
							</FieldLabel>
							<NumberInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0"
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
				name="yellowCards"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>Cartões amarelos</FieldLabel>
							<NumberInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0"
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
				name="redCards"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>Cartões vermelhos</FieldLabel>
							<NumberInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0"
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
				name="averageRating"
				children={(field) => {
					const isInvalid =
						field.state.meta.isTouched && !field.state.meta.isValid
					return (
						<Field data-invalid={isInvalid}>
							<FieldLabel htmlFor={field.name}>Nota média</FieldLabel>
							<AverageRatingInput
								id={field.name}
								name={field.name}
								isInvalid={isInvalid}
								value={field.state.value}
								onBlur={field.handleBlur}
								onValueChange={field.handleChange}
								placeholder="0,0"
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
	)
}
