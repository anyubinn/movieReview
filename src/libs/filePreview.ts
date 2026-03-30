export function encodeFileToBase64(fileBlob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(fileBlob);

        reader.onload = () => {
            if (typeof reader.result === "string") {
                resolve(reader.result);
            } else {
                reject("Invalid file result");
            }
        };

        reader.onerror = () => reject(reader.error);
    });
}