import { formOptions } from '@tanstack/react-form'
import { seasonFormBaseDefaultValues } from '../season-form/form-options'

export const finalizeSeasonFormOpts = formOptions({
	defaultValues: {
		...seasonFormBaseDefaultValues,
		stayedAtClub: true,
		newClubName: '',
	},
})
