import { createFileRoute } from '@tanstack/react-router'

import { UpdatePasswordForm } from '@/domains/auth/components/update-password-form'
import { AuthPage } from '@/domains/auth/components/auth-page'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_auth/update-password')({
	head: getRouteHead('Atualizar senha'),
	component: UpdatePassword,
})

function UpdatePassword() {
	return (
		<AuthPage>
			<UpdatePasswordForm />
		</AuthPage>
	)
}
