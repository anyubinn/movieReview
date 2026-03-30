export const modalStyles = {
    overlay: {
        backgroundColor: "rgba(0, 0, 0, 0.6)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
    },
    content: {
        position: "static",
        inset: "unset",
        background: "#456",
        border: "none",
        borderRadius: 5,
        padding: 20,
        width: 400,
        maxWidth: "90vw",
        color: "white",
        overflow: "visible",
    },
} as const;