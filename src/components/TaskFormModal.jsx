import { useState } from "react";
import { useFormStatus } from 'react-dom';

import { MdClose } from "react-icons/md";

import { Priority } from "../Priority";
import { useTasks } from "../TaskContext";

const TaskFormModal = ({ taskData, action, taskType, onCancel }) => {
	const [taskTitle, setTaskTitle] = useState(taskData?.title ?? '');
	const [taskDetails, setTaskDetails] = useState(taskData?.details ?? '');
	const [taskAssignedTo, setTaskAssignedTo] = useState(taskData?.assignedTo ?? '');
	const [taskPriority, setTaskPriority] = useState(taskData?.priority ?? '');

	const { pending } = useFormStatus();
	const { addTask, editTask } = useTasks();

	const users = [];
	for (let i = 0; i < 10; i++) {
		users.push(i + 1);
	}

	async function handleSubmit(formData) {
		const task = {
			id: taskData?.id ?? crypto.randomUUID(),
			userId: taskData?.userId ?? 1,
			title: formData.get('taskTitle'),
			details: formData.get('taskDetails'),
			createdAt: taskData?.createdAt ?? new Date(),
			assignedTo: formData.get('taskAssignedTo') == "Unassigned" ? null : formData.get('taskAssignedTo'),
			priority: formData.get('taskPriority'),
			status: taskData?.status ?? taskType,
		};

		if (task.title && task.details && task.priority != null) {
			if (action == "ADD") {
				addTask(task);
			}

			if (action == "EDIT") {
				editTask(taskData.id, task);
			}

			onCancel();
		} else {
			setTaskTitle(task.title);
			setTaskDetails(task.details);
			setTaskAssignedTo(task.assignedTo);
			setTaskPriority(task.priority);
		}
	}

	return (
		<section className="modal-overlay">
			<section className="modal modal-add">
				<section className="modal-header">
					<h1>{action == "EDIT" ? "Edit task:" : "Add Task:"}</h1>
					<button onClick={onCancel} className="modal-btn modal-btn-close"><MdClose /></button>
				</section>
				<section className="modal-content modal-add-content">
					<form action={handleSubmit}>
						<label htmlFor="taskTitle">
							Title:
							<input type="text" id="taskTitle" placeholder="Walk the dogs..." name="taskTitle" defaultValue={taskTitle} disabled={pending} required />
						</label>
						<label htmlFor="taskDetails">
							Details:
							<textarea cols="20" rows="8" type="text" id="taskDetails" placeholder="Take a leash, and walk to the park..." name="taskDetails" defaultValue={taskDetails} disabled={pending} required></textarea>
						</label>
						<label htmlFor="taskAssignedTo">
							Assigned to:
							<select id="taskAssignedTo" name="taskAssignedTo" value={taskAssignedTo} disabled={pending} onChange={(e) => setTaskAssignedTo(e.target.value)}>
								<option value="" disabled>Select an option</option>
								<option key={'unassigned'} value={null}>Unassigned</option>
								{users.map((user) => (
									<option key={user} value={user}>{user}</option>
								))}
							</select>
						</label>
						<label htmlFor="taskPriority">
							Priority Level:
							<select id="taskPriority" name="taskPriority" value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)} disabled={pending} required>
								<option value="" disabled>Select Priority</option>
								{Object.entries(Priority).map(([key, value], index) => (
									<option key={key} value={value}>{value}</option>
								))}
							</select>
						</label>
						<section className="modal-cta modal-add-cta">
							<button className="btn modal-btn modal-btn-confirm modal-btn-add-submit" type="submit" disabled={pending}>{action == "ADD" ? (pending ? "Adding task..." : "Add task") : (pending ? "Updating..." : "Edit task")}</button>
						</section>
					</form>
				</section>
			</section>
		</section >
	);
};

export default TaskFormModal;