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
		<form onSubmit={handleSubmit}>
			<input value={text} onChange={e => setText(e.target.value)} />
			<button type="submit">Добавить</button>
		</form>
	)
}