import { Input } from '../ui/input'

type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, 'type'>

export function PasswordInput(props: PasswordInputProps) {
	return <Input type="password" {...props} />
}
