import { MdClose } from "react-icons/md";

const ConfirmationModal = ({ title, message, onConfirm, onCancel }) => {
	return (
		<section className="modal-overlay">
			<section className="modal confirmation-modal">
				<section className="modal-header">
					<h3>{title}</h3>
					<button onClick={onCancel} className="modal-btn modal-btn-close"><MdClose /></button>
				</section>
				<section className="modal-content">
					<p>{message}</p>
				</section>
				<hr className="modal-divider" />
				<section className="modal-cta">
					<button onClick={onCancel} className="modal-btn modal-btn-cancel">Cancel</button>
					<button onClick={onConfirm} className="modal-btn modal-btn-confirm">Confirm</button>

				</section>
			</section>
		</section >
	);
};

export default ConfirmationModal;