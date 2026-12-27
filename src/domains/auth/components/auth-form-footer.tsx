import type { ReactNode } from 'react'

type AuthFormFooterProps = {
	children: ReactNode
}

export function AuthFormFooter({ children }: AuthFormFooterProps) {
	return <div className="mt-4 text-center text-sm">{children}</div>
}
