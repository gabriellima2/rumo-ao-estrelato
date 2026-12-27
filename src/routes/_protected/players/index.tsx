import { Link, createFileRoute } from '@tanstack/react-router'
import { PlusIcon } from 'lucide-react'
import { Button } from '@/shared/components/ui/button'
import {
	Header,
	HeaderActions,
	HeaderTitle,
} from '@/shared/components/dashboard/header'
import { Shell, ShellContent } from '@/shared/components/dashboard/shell'
import { PlayersList } from '@/domains/players/components/players-list'
import { SignOutButton } from '@/domains/auth/components/sign-out-button'
import { getRouteHead } from '@/shared/lib/page-title'

export const Route = createFileRoute('/_protected/players/')({
	head: getRouteHead('Meus jogadores'),
	component: RouteComponent,
})

function RouteComponent() {
	return (
		<Shell>
			<ShellContent>
				<Header>
					<HeaderTitle>Meus jogadores</HeaderTitle>
					<HeaderActions>
						<Button
							nativeButton={false}
							render={
								<Link title="Adicionar jogador" to="/players/create">
									<PlusIcon aria-hidden />
								</Link>
							}
						/>
						<SignOutButton />
					</HeaderActions>
				</Header>

				<PlayersList />
			</ShellContent>
		</Shell>
	)
}
