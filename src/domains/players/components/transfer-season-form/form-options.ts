import { formOptions } from '@tanstack/react-form'
import { seasonFormBaseDefaultValues } from '../season-form/form-options'

export const transferSeasonFormOpts = formOptions({
	defaultValues: {
		...seasonFormBaseDefaultValues,
		newClubName: '',
	},
})
