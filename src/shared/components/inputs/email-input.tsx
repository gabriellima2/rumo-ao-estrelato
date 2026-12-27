import { Input } from '../ui/input'

type EmailInputProps = Omit<React.ComponentProps<typeof Input>, 'type'>

export function EmailInput(props: EmailInputProps) {
	return <Input type="email" {...props} />
}
