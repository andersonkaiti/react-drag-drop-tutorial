import { useDraggable } from '@dnd-kit/core'
import type { ITask } from '../@types/task'

interface ITaskCardProps {
	task: ITask
}

export function TaskCard({ task }: ITaskCardProps) {
	const { attributes, listeners, setNodeRef, transform } = useDraggable({
		id: task.id,
	})

	const style = transform
		? {
				transform: `translate(${transform.x}px, ${transform.y}px)`,
			}
		: undefined

	return (
		<div
			className="cursor-grab rounded-lg bg-neutral-700 p-4 shadow-sm hover:shadow-md"
			ref={setNodeRef}
			{...listeners}
			{...attributes}
			style={style}
		>
			<h3 className="font-medium text-neutral-100">{task.title}</h3>
			<p className="mt-2 text-sm text-neutral-400">{task.description}</p>
		</div>
	)
}
