import { useState, useEffect } from "react";
import { FaPlusSquare } from "react-icons/fa";

import TaskFormModal from './TaskFormModal';

import { useTasks } from "../TaskContext";
import TaskCard from "./TaskCard";

const Column = ({ colFor, heading }) => {
	const [showAdd, setShowAdd] = useState(false);
	const { taskData, draggedId, setDraggedId, changeStatus } = useTasks();
	let colTasks = taskData.filter((taskItem) => taskItem.status == colFor);
	const [isValidDropZone, setIsValidDropZone] = useState(false);

	const handleDragOver = (e) => {
		e.preventDefault();
	};

	const handleDrop = (e) => {
		const draggedTask = taskData.filter((taskItem) => taskItem.id == draggedId);

		if (draggedTask.status != colFor) {
			changeStatus(draggedId, colFor);
			colTasks = [...colTasks, draggedTask];
		}

		setDraggedId('');
		setIsValidDropZone(false);
	};

	useEffect(() => {
		if (draggedId != '' && !colTasks.some((taskItem) => taskItem.id == draggedId)) {
			setIsValidDropZone(true);
		} else {
			setIsValidDropZone(false);
		}
	}, [draggedId]);

	return (
		<>
			{showAdd && <TaskFormModal action="ADD" taskType={colFor} onCancel={() => setShowAdd(false)} />}
			<section className={"column" + (isValidDropZone ? " column-drop-zone" : '')} id={"column-type-" + colFor} onDragOver={handleDragOver} onDrop={handleDrop}>
				<section className="column-heading">
					<h2>{heading}</h2>
					<button onClick={() => setShowAdd(true)} className="btn col-btn col-btn-add"><FaPlusSquare className="col-btn-add-icon" />Add Task</button>
				</section>
				<section className="column-tasks">
					{colTasks && colTasks.map((taskItem) => (
						<TaskCard taskData={taskItem} key={taskItem.id} />
					))}
				</section>
			</section >
		</>

	);
};

export default Column;