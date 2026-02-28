import { generateComponents } from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";

// Generate the upload components based on the file router
const uploadComponents = generateComponents<OurFileRouter>();

// Destructure the components
export const { UploadButton, UploadDropzone, Uploader } = uploadComponents;
