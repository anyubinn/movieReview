import path from "path";
import { promises as fs } from "fs";

const fileRegex = /\.(jpg|jpeg|png|gif|bmp|webp|tiff|tif)$/i;

export async function fileUpload(file: File, detailPath: string) {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (!fileRegex.test(file.name)) {
        return null;
    }

    const ext = file.name.split(".").pop();
    const imageName = `${Date.now()}.${ext}`;

    const uploadDir = path.join(process.cwd(), "public", "uploads", detailPath);
    await fs.mkdir(uploadDir, {recursive: true});

    const imagePath = path.join(uploadDir, imageName);
    await fs.writeFile(imagePath, buffer);

    return `/uploads/${detailPath}/${imageName}`;
}
