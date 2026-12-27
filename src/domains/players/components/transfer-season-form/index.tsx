import { useRouter } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
	seasonMutations,
	seasonQueryKeys,
} from '@/domains/players/queries/seasons'
import { momentQueryKeys } from '@/domains/players/queries/moments'
import { MultiStepForm } from '@/shared/components/multi-step-form/multi-step-form'
import { TextInput } from '@/shared/components/inputs/text-input'
import { YesNoToggle } from '@/shared/components/inputs/yes-no-toggle'
import {
	Field,
	FieldError,
	FieldGroup,
	FieldLabel,
} from '@/shared/components/ui/field'
import { toast } from '@/shared/components/ui/toast'
import {
	toSeasonAchievementsInput,
	toSeasonStatsInput,
} from '../season-form/mappers'
import { StatsFields } from '../season-form/stats-fields'
import { useAppForm } from '../season-form/form-hook'
import { transferSeasonFormOpts } from './form-options'
import {
	TRANSFER_SEASON_STEP_SCHEMAS,
	transferSeasonFormSchema,
} from './schema'
import type { TransferSeasonFormValues } from './schema'
import type { MultiStepFormStep } from '@/shared/components/multi-step-form/multi-step-form-context'

export function TransferSeasonForm({
	currentSeasonId,
	currentClubName,
}: {
	currentSeasonId: string
	currentClubName: string
}) {
	const queryClient = useQueryClient()
	const { navigate } = useRouter()

	const { mutateAsync: transferSeason, isPending } = useMutation({
		mutationFn: seasonMutations.transfer,
		onSuccess: ({ newSeasonId }) => {
			queryClient.invalidateQueries({ queryKey: seasonQueryKeys.details })
			queryClient.invalidateQueries({ queryKey: seasonQueryKeys.byPlayers })
			queryClient.invalidateQueries({
				queryKey: seasonQueryKeys.careerSummaries,
			})
			queryClient.invalidateQueries({ queryKey: momentQueryKeys.all })

			toast.add({
				type: 'success',
				title: 'Transferência registrada com sucesso!',
			})

			navigate({
				to: '/players/seasons/$seasonId',
				params: { seasonId: newSeasonId },
			})
		},
		onError: (error) => {
			toast.add({
				type: 'error',
				title:
					error instanceof Error
						? error.message
						: 'Erro ao registrar transferência',
			})
		},
	})

	const form = useAppForm({
		...transferSeasonFormOpts,
		validators: {
			onSubmit: transferSeasonFormSchema,
		},
		onSubmit: async ({ value }) => {
			await transferSeason({
				seasonId: currentSeasonId,
				stats: toSeasonStatsInput(value),
				achievements: toSeasonAchievementsInput(value.achievements),
				newClubName: value.newClubName,
			})
		},
	})

	function validateCurrentStep(stepId: TransferSeasonStepId) {
		const stepValues = pickStepValues(stepId, form.state.values)
		const result = TRANSFER_SEASON_STEP_SCHEMAS[stepId].safeParse(stepValues)

		if (!result.success) {
			const firstError = result.error.issues[0]?.message
			toast.add({
				type: 'error',
				title: firstError ?? 'Verifique os campos do passo atual',
			})

			return false
		}

		return true
	}

	return (
		<MultiStepForm.Provider<TransferSeasonStepId>
			steps={TRANSFER_SEASON_STEPS}
			validateCurrentStep={validateCurrentStep}
			onSubmit={form.handleSubmit}
		>
			<form.AppForm>
				<MultiStepForm.Content>
					<MultiStepForm.Header />

					<MultiStepForm.Step id="stats">
						<p className="text-muted-foreground mb-4 text-sm">
							Registre as estatísticas pelo{' '}
							<span className="text-foreground font-medium">
								{currentClubName}
							</span>{' '}
							antes da transferência.
						</p>
						<StatsFields />
					</MultiStepForm.Step>

					<MultiStepForm.Step id="achievements">
						<FieldGroup>
							<form.Field
								name="wonAchievements"
								children={(field) => (
									<Field>
										<FieldLabel>Ganhou títulos neste clube?</FieldLabel>
										<YesNoToggle
											value={field.state.value}
											onChange={(value) => {
												field.handleChange(value)
												if (!value) {
													form.setFieldValue('achievements', [])
												}
											}}
										/>
									</Field>
								)}
							/>

							<form.Subscribe
								selector={(state) => state.values.wonAchievements}
								children={(wonAchievements) =>
									wonAchievements ? (
										<form.AppField name="achievements" mode="array">
											{(field) => <field.AchievementsField />}
										</form.AppField>
									) : null
								}
							/>
						</FieldGroup>
					</MultiStepForm.Step>

					<MultiStepForm.Step id="new-club">
						<FieldGroup>
							<p className="text-muted-foreground mb-2 text-sm">
								Saindo do{' '}
								<span className="text-foreground font-medium">
									{currentClubName}
								</span>
								. Informe o novo clube para continuar a temporada.
							</p>
							<form.Field
								name="newClubName"
								children={(field) => {
									const isInvalid =
										field.state.meta.isTouched && !field.state.meta.isValid
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>
												Nome do novo clube
											</FieldLabel>
											<TextInput
												id={field.name}
												name={field.name}
												isInvalid={isInvalid}
												value={field.state.value}
												onBlur={field.handleBlur}
												onValueChange={field.handleChange}
												placeholder="Ex: Barcelona"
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
					</MultiStepForm.Step>
				</MultiStepForm.Content>
			</form.AppForm>

			<form.Subscribe
				selector={(state) => [state.isSubmitting]}
				children={([isSubmitting]) => {
					const isLoading = isSubmitting || isPending
					return (
						<MultiStepForm.Footer>
							<MultiStepForm.BackButton isLoading={isLoading} />
							<MultiStepForm.SubmitButton
								submitLabel="Confirmar transferência"
								isLoading={isLoading}
							/>
						</MultiStepForm.Footer>
					)
				}}
			/>
		</MultiStepForm.Provider>
	)
}

type TransferSeasonStepId = 'stats' | 'achievements' | 'new-club'

const TRANSFER_SEASON_STEPS: MultiStepFormStep<TransferSeasonStepId>[] = [
	{ id: 'stats' },
	{ id: 'achievements' },
	{ id: 'new-club' },
]

function pickStepValues(
	stepId: TransferSeasonStepId,
	values: TransferSeasonFormValues,
) {
	switch (stepId) {
		case 'stats':
			return {
				appearances: values.appearances,
				goals: values.goals,
				assists: values.assists,
				cleanSheets: values.cleanSheets,
				yellowCards: values.yellowCards,
				redCards: values.redCards,
				averageRating: values.averageRating,
			}
		case 'achievements':
			return {
				wonAchievements: values.wonAchievements,
				achievements: values.achievements,
			}
		case 'new-club':
			return {
				newClubName: values.newClubName,
			}
	}
}
