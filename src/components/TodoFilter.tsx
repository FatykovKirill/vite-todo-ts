import type { FilterProps, Filter } from "../types";

const filters: Filter[] = ["all", "active", "completed"]

export default function Filter({ currentFilter, setFilter }: FilterProps) {

	return (
		<div className="flex gap-2 mb-4 justify-center">
			{filters.map((f) => (
				<button
					key={f}
					onClick={() => setFilter(f)}
					className={`px-3 py-1 rounded cursor-pointer hover:bg-blue-700 hover:text-white ${currentFilter === f ? "bg-blue-500 text-white" : "bg-gray-200"
						}`}
				>
					{f === "all" ? "Все" : f === "active" ? "Активные" : "Выполненные"}
				</button>
			))}
		</div>
	)
};

