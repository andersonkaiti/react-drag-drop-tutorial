import { useDroppable } from '@dnd-kit/core'
import type { IColumn } from '../@types/column'
import type { ITask } from '../@types/task'
import { TaskCard } from './task-card'

interface IColumnProps {
	column: IColumn
	tasks: ITask[]
}

export function Column({ column, tasks }: IColumnProps) {
	const { setNodeRef } = useDroppable({
		id: column.id,
	})

	return (
		<div className="flex flex-1 flex-col rounded-lg bg-neutral-800 p-4">
			<h2 className="mb-4 font-semibold text-neutral-100">{column.title}</h2>
			<div className="flex flex-1 flex-col gap-4" ref={setNodeRef}>
				{tasks.map((task) => (
					<TaskCard task={task} key={task.id} />
				))}
			</div>
		</div>
	)
}
