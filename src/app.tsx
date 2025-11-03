import { useState } from 'react'
import type { IColumn } from './@types/column'
import type { ITask } from './@types/task'
import { Column } from './components/column'
import { INITIAL_TASKS } from './mocks/task'

const COLUMNS: IColumn[] = [
	{ id: 'TODO', title: 'To Do' },
	{ id: 'IN_PROGRESS', title: 'In Progress' },
	{ id: 'DONE', title: 'Done' },
]

export function App() {
	const [tasks, setTasks] = useState<ITask[]>(INITIAL_TASKS)

	return (
		<div className="p-4 min-h-screen place-items-center grid">
			<div className="grid gap-8 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
				{COLUMNS.map((column) => (
					<Column
						column={column}
						tasks={tasks.filter((task) => task.status === column.id)}
						key={column.id}
					/>
				))}
			</div>
		</div>
	)
}
