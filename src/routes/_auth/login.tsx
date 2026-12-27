import { createFileRoute } from '@tanstack/react-router'

import { LoginForm } from '@/domains/auth/components/login-form'
import { AuthPage } from '@/domains/auth/components/auth-page'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_auth/login')({
	head: getRouteHead('Entrar'),
	component: Login,
})

function Login() {
	return (
		<AuthPage>
			<LoginForm />
		</AuthPage>
	)
}
