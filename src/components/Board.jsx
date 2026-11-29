import Column from "./Column";

import { Status } from "../Status";

export const Board = () => {
	return (
		<main className="board">
			<section className="board-heading">
				<h1>KANBAN BOARD</h1>
			</section>

			<section className="board-columns">
				<Column colFor={Status.TODO} heading="To-Do:" />
				<Column colFor={Status.IN_PROGRESS} heading="In-Progress:" />
				<Column colFor={Status.COMPLETED} heading="Completed:" />
			</section>
		</main>
	);
};
