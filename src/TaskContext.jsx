import { createContext, useContext, useEffect, useState } from "react";

import { tasks as initialTasks } from "./Tasks";

const TaskContext = createContext();

const TaskProvider = ({ children }) => {
	const [taskData, setTaskData] = useState(JSON.parse(localStorage.getItem('task-data')));
	const [draggedId, setDraggedId] = useState('');

	const deleteTask = (id) => {
		if (id) {
			const newTaskData = taskData.filter((taskItem) => taskItem.id !== id);
			setTaskData(newTaskData);
		}
	};

	const addTask = (newTask) => {
		setTaskData((prev) => [...prev, newTask]);
	};

	const editTask = (id, task) => {
		const newTaskData = [...taskData];
		for (let i = 0; i < newTaskData.length; ++i) {
			if (newTaskData[i].id == id) {
				newTaskData[i] = task;
				break;
			}
		}

		setTaskData(newTaskData);
	};

	const changeStatus = (id, newStatus) => {
		const newTaskData = [...taskData];
		for (let i = 0; i < newTaskData.length; ++i) {
			if (newTaskData[i].id == id) {
				newTaskData[i].status = newStatus;
				break;
			}
		}

		setTaskData(newTaskData);
	};

	useEffect(() => {
		if (!taskData) {
			localStorage.setItem('task-data', JSON.stringify(initialTasks));
			setTaskData(JSON.parse(localStorage.getItem('task-data')));
		}
	}, []);

	useEffect(() => {
		localStorage.setItem('task-data', JSON.stringify(taskData));
	}, [taskData]);

	const value = { draggedId, setDraggedId, taskData, deleteTask, addTask, editTask, changeStatus };

	return (
		<TaskContext.Provider value={value}>
			{children}
		</TaskContext.Provider>
	);
};

const useTasks = () => useContext(TaskContext);

export { TaskProvider, useTasks };