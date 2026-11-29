import { Status } from "./Status";
import { Priority } from "./Priority";

export const tasks = [
	{
		id: crypto.randomUUID(),
		userId: 1,
		title: "Complete Project",
		details: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate doloribus, ab facilis at vel, nisi ex voluptatibus, blanditiis totam libero laborum. Eum quod in deleniti eligendi iste aliquid assumenda laborum?",
		createdAt: new Date(),
		assignedTo: null,
		priority: Priority.LOW,
		status: Status.TODO,
	},
	{
		id: crypto.randomUUID(),
		userId: 1,
		title: "Complete 'Board' Component",
		details: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate doloribus, ab facilis at vel, nisi ex voluptatibus, blanditiis totam libero laborum. Eum quod in deleniti eligendi iste aliquid assumenda laborum?",
		createdAt: new Date(),
		assignedTo: null,
		priority: Priority.MID,
		status: Status.IN_PROGRESS,
	},
	{
		id: crypto.randomUUID(),
		userId: 1,
		title: "Set-up React project",
		details: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate doloribus, ab facilis at vel, nisi ex voluptatibus, blanditiis totam libero laborum. Eum quod in deleniti eligendi iste aliquid assumenda laborum?",
		createdAt: new Date(),
		assignedTo: null,
		priority: Priority.HIGH,
		status: Status.COMPLETED,
	},
	{
		id: crypto.randomUUID(),
		userId: 1,
		title: "Learn State Management",
		details: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate doloribus, ab facilis at vel, nisi ex voluptatibus, blanditiis totam libero laborum. Eum quod in deleniti eligendi iste aliquid assumenda laborum?",
		createdAt: new Date(),
		assignedTo: 2,
		priority: Priority.HIGH,
		status: Status.IN_PROGRESS,
	},
];