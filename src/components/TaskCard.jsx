import { useState } from "react";

import { FaRegTrashAlt } from "react-icons/fa";
import { BiEdit } from "react-icons/bi";

import { formatDate } from "../utilities";
import ConfirmationModal from "./ConfirmationModal";
import TaskFormModal from './TaskFormModal';
import { useTasks } from "../TaskContext";

const TaskCard = ({ taskData }) => {

	const [showConfirm, setShowConfirm] = useState(false);
	const [showEdit, setShowEdit] = useState(false);
	const { deleteTask, draggedId, setDraggedId } = useTasks();

	const handleDelete = (e) => {
		deleteTask(taskData.id);
	};

	const handleDragStart = (e) => {
		setDraggedId(taskData.id);
	};

	const handleDragEnd = (e) => {
		setDraggedId('');
	};

	return (
		<>
			{showConfirm && <ConfirmationModal title={`Delete '${taskData.title}' ?`} message="This action is irreversible!" onConfirm={handleDelete} onCancel={() => setShowConfirm(false)} />}
			{showEdit && <TaskFormModal onCancel={() => setShowEdit(false)} action="EDIT" taskType={taskData.status} taskData={taskData} />}
			<section className={"card card-priority-" + taskData.priority + " "} id={draggedId === taskData.id ? 'card-dragging' : ''} draggable onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
				<section className="card-title">
					<h3>{taskData.title}</h3>
				</section>
				<section className="card-body">
					<p className="card-body-details">{taskData.details}</p>
					<p className={taskData.assignedTo ? "card-body-assigned" : "card-body-unassigned"}>{taskData.assignedTo ? "Assigned to: " + taskData.assignedTo : "Unassigned"}</p>
					<p className="card-body-created-at">Created at: <span className="card-body-created-at-date">{formatDate(taskData.createdAt)}</span></p>
					<p className="card-body-priority">{taskData.priority}</p>
					<button onClick={() => setShowEdit(true)} className="card-body-edit-btn"><span className="card-body-edit"><BiEdit /></span></button>
					<button onClick={() => setShowConfirm(true)} className="card-body-delete-btn"><span className="card-body-delete"><FaRegTrashAlt /></span></button>
				</section>
			</section>
		</>
	);
};

export default TaskCard;