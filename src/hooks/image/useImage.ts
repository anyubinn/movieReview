import React, {useState} from "react";
import {encodeFileToBase64} from "@/libs/filePreview";

export function useImage(imageUrl?: string) {
    const [imageSrc, setImageSrc] = useState(imageUrl);

    async function handleImagePreview(file: File) {
        const base64 = await encodeFileToBase64(file);
        setImageSrc(base64);
    }

    function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
        e.currentTarget.src = "/img/no-img-icon-p.png"
    }

    return {
        imageSrc, handleImagePreview, handleImageError
    }
}