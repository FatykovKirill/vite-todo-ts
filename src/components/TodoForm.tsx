import { useState } from "react";

import type { TodoFormProps } from "../types"

export default function TodoForm({ onAdd }: TodoFormProps) {
	const [text, setText] = useState("")

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (!text.trim()) return

		onAdd(text)
		setText("")
	}

	return (
		<form onSubmit={handleSubmit} className="flex gap-2 mb-4 cursor-pointer">
			<input
				className="flex-1 border p-2 rounded"
				placeholder="Введите задачу..."
				value={text}
				onChange={e => setText(e.target.value)} />

			<button type="submit" className="cursor-pointer bg-blue-500 text-white px-4 rounded hover:bg-blue-600">Добавить</button>
		</form >
	)
}