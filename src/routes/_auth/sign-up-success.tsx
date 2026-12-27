import { createFileRoute } from '@tanstack/react-router'

import { AuthCard } from '@/domains/auth/components/auth-card'
import { AuthPage } from '@/domains/auth/components/auth-page'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_auth/sign-up-success')({
	head: getRouteHead('Cadastro realizado'),
	component: SignUpSuccess,
})

function SignUpSuccess() {
	return (
		<AuthPage>
			<AuthCard
				title="Obrigado por se cadastrar!"
				description="Verifique seu e-mail para confirmar"
			>
				<p className="text-muted-foreground text-sm">
					Você se cadastrou com sucesso. Verifique seu e-mail para confirmar sua
					conta antes de entrar.
				</p>
			</AuthCard>
		</AuthPage>
	)
}
