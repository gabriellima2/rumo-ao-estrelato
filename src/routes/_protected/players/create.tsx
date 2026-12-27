import { createFileRoute } from '@tanstack/react-router'
import { CreatePlayerForm } from '@/domains/players/components/create-player-form'
import { Shell, ShellContent } from '@/shared/components/dashboard/shell'
import {
	Header,
	HeaderStart,
	HeaderTitle,
} from '@/shared/components/dashboard/header'
import { BackButton } from '@/shared/components/buttons/back-button'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_protected/players/create')({
	head: getRouteHead('Adicionar jogador'),
	component: RouteComponent,
})

function RouteComponent() {
	return (
		<Shell>
			<ShellContent>
				<Header>
					<HeaderStart>
						<BackButton to="/players" />
						<HeaderTitle>Adicionar jogador</HeaderTitle>
					</HeaderStart>
				</Header>
				<CreatePlayerForm />
			</ShellContent>
		</Shell>
	)
}
