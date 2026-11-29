import { Board } from "./components/Board";
import { TaskProvider } from "./TaskContext";

import { tasks } from './Tasks.js';

const App = () => {

	return (
		<TaskProvider>
			<Board />
		</TaskProvider>

	);
};

export default App;