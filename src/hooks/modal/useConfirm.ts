import React, {useState} from "react";

export function useConfirm(onConfirm: () => void) {
    const [isOpen, setIsOpen] = useState(false);

    function open(e?: React.MouseEvent<HTMLButtonElement>) {
        if (e) {
            e.preventDefault();
        }
        setIsOpen(true);
    }

    function handleConfirm() {
        setIsOpen(false);
        onConfirm();
    }

    function handleCancel() {
        setIsOpen(false);
    }

    function blockEnterSubmit(e: React.KeyboardEvent<HTMLFormElement>) {
        if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
            e.preventDefault();
        }
    }

    return {
        isOpen, open, handleConfirm, handleCancel, blockEnterSubmit
    }
}