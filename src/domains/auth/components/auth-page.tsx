import { cn } from '@/shared/lib/utils'

type AuthPageProps = React.ComponentPropsWithoutRef<'div'>

export function AuthPage({ className, children, ...props }: AuthPageProps) {
	return (
		<div
			className={cn(
				'flex min-h-svh w-full items-center justify-center p-6 md:p-10',
				className,
			)}
			{...props}
		>
			<div className="w-full max-w-sm">{children}</div>
		</div>
	)
}
