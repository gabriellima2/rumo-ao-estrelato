export const VALIDATION_MESSAGES = {
	required: 'Obrigatório',
	minLength: (minLength: number) => `Mínimo de ${minLength} caracteres`,
	maxLength: (maxLength: number) => `Máximo de ${maxLength} caracteres`,
	minValue: (min: number) => `Mínimo ${min}`,
	maxValue: (max: number) => `Máximo ${max}`,
	invalidEmail: 'Informe um e-mail válido',
	invalidValue: 'Valor inválido',
	passwordsDoNotMatch: 'As senhas não coincidem',
}
