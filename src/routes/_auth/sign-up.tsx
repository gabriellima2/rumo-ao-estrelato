import { createFileRoute } from '@tanstack/react-router'

import { SignUpForm } from '@/domains/auth/components/sign-up-form'
import { AuthPage } from '@/domains/auth/components/auth-page'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_auth/sign-up')({
	head: getRouteHead('Criar conta'),
	component: SignUp,
})

function SignUp() {
	return (
		<AuthPage>
			<SignUpForm />
		</AuthPage>
	)
}
