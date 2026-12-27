import { createContext, useCallback, useContext, useMemo } from 'react'
import { createClient } from '@/integrations/supabase/client'
import type { PropsWithChildren } from 'react'

type SignInInput = {
	email: string
	password: string
}

type SignUpInput = {
	email: string
	password: string
	emailRedirectTo: string
}

type PasswordResetInput = {
	email: string
	redirectTo: string
}

type AuthContextValue = {
	signIn: (input: SignInInput) => Promise<void>
	signUp: (input: SignUpInput) => Promise<{ hasSession: boolean }>
	signOut: () => Promise<void>
	requestPasswordReset: (input: PasswordResetInput) => Promise<void>
	updatePassword: (password: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth() {
	const context = useContext(AuthContext)

	if (!context) {
		throw new Error('useAuth must be used within an AuthProvider')
	}

	return context
}

export function AuthProvider({ children }: PropsWithChildren) {
	const signIn = useCallback(async ({ email, password }: SignInInput) => {
		const supabase = createClient()
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		})

		if (error) throw error
	}, [])

	const signUp = useCallback(
		async ({
			email,
			password,
			emailRedirectTo,
		}: SignUpInput): Promise<{ hasSession: boolean }> => {
			const supabase = createClient()
			const { data, error } = await supabase.auth.signUp({
				email,
				password,
				options: { emailRedirectTo },
			})

			if (error) throw error

			return { hasSession: Boolean(data.session) }
		},
		[],
	)

	const signOut = useCallback(async () => {
		const supabase = createClient()
		await supabase.auth.signOut()
	}, [])

	const requestPasswordReset = useCallback(
		async ({ email, redirectTo }: PasswordResetInput) => {
			const supabase = createClient()
			const { error } = await supabase.auth.resetPasswordForEmail(email, {
				redirectTo,
			})

			if (error) throw error
		},
		[],
	)

	const updatePassword = useCallback(async (password: string) => {
		const supabase = createClient()
		const { error } = await supabase.auth.updateUser({ password })

		if (error) throw error
	}, [])

	const value = useMemo<AuthContextValue>(
		() => ({
			signIn,
			signUp,
			signOut,
			requestPasswordReset,
			updatePassword,
		}),
		[signIn, signUp, signOut, requestPasswordReset, updatePassword],
	)

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
