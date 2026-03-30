import ReactModal from "react-modal";
import {ConfirmModalProps} from "@/types/modal";
import {modalStyles} from "@/styles/modalStyles";
import styles from "@/styles/ConfirmModal.module.css";

export function ConfirmModal({
                                 isOpen,
                                 title,
                                 message,
                                 confirmText = "확인",
                                 cancelText = "취소",
                                 onConfirm,
                                 onCancel
                             }: ConfirmModalProps) {
    return (
        <ReactModal isOpen={isOpen} onRequestClose={onCancel} ariaHideApp={false} style={modalStyles}>
            <div className={styles.divider}>
                <div className={styles.top}>
                    {title && <h3>{title}</h3>}
                </div>
            </div>
            <div className={styles.middle}>
                <p>{message}</p>
            </div>
            <div className={styles.bottom}>
                <button type="button" onClick={onConfirm} className={styles.confirmBtn}>
                    {confirmText}
                </button>
                <button type="button" onClick={onCancel} className={styles.cancelBtn}>
                    {cancelText}
                </button>
            </div>
        </ReactModal>
    );
}