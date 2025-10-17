import type { TodoListProps } from "../types"
import TodoItem from "./TodoItem"

export default function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
	return (
		<ul className="divide-y">
			{todos.map(todo => (
				<TodoItem
					key={todo.id}
					todo={todo}
					onToggle={onToggle}
					onDelete={onDelete}
				/>
			))}
		</ul>
	)
}