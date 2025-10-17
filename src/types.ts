export interface Todo {
	id: string
	text: string
	completed: boolean
}

export interface TodoFormProps {
	onAdd: (text: string) => void
}