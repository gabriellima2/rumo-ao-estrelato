'use client'

import { LogOutIcon } from 'lucide-react'
import { useRouter } from '@tanstack/react-router'
import { useMutation } from '@tanstack/react-query'
import { Button } from '@/shared/components/ui/button'
import { toast } from '@/shared/components/ui/toast'
import { useAuth } from '../auth-context'

type SignOutButtonProps = Omit<
	React.ComponentProps<typeof Button>,
	'isLoading' | 'onClick' | 'children'
>

export function SignOutButton(props: SignOutButtonProps) {
	const { navigate } = useRouter()
	const { signOut } = useAuth()

	const { mutateAsync: signOutMutation, isPending } = useMutation({
		mutationFn: signOut,
		onSuccess: () => {
			navigate({ to: '/login' })
		},
		onError: () => {
			toast.add({
				type: 'error',
				title: 'Erro ao sair',
			})
		},
	})

	return (
		<Button
			title="Sair"
			variant="ghost"
			onClick={() => signOutMutation()}
			isLoading={isPending}
			{...props}
		>
			<LogOutIcon aria-hidden />
		</Button>
	)
}
