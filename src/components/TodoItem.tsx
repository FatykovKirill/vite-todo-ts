import type { TodoItemProps } from "../types";


export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
	return (
		<li className="flex justify-between items-center py-2">
			<div className="flex items-center gap-2">
				<input
					type="checkbox"
					checked={todo.completed}
					onChange={() => onToggle(todo.id)}
				/>
				<span className={todo.completed ? "line-through text-gray-400" : ""}>
					{todo.text}
				</span>
			</div>
			<button onClick={() => onDelete(todo.id)} className="text-red-500">
				Delete
			</button>
		</li>
	)
};
