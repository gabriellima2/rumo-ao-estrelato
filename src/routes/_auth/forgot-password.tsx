import { createFileRoute } from '@tanstack/react-router'

import { ForgotPasswordForm } from '@/domains/auth/components/forgot-password-form'
import { AuthPage } from '@/domains/auth/components/auth-page'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_auth/forgot-password')({
	head: getRouteHead('Resetar sua senha'),
	component: ForgotPassword,
})

function ForgotPassword() {
	return (
		<AuthPage>
			<ForgotPasswordForm />
		</AuthPage>
	)
}
