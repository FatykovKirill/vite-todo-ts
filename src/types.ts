export type Filter = "all" | "active" | "completed"
export interface Todo {
	id: string
	text: string
	completed: boolean
}

export interface TodoFormProps {
	onAdd: (text: string) => void
}
export interface TodoItemProps {
	todo: Todo
	onToggle: (id: string) => void
	onDelete: (id: string) => void
}
export interface TodoListProps {
	todos: Todo[]
	onToggle: (id: string) => void
	onDelete: (id: string) => void
}

export interface FilterProps {
	currentFilter: Filter
	setFilter: (filter: Filter) => void
}