"use client";
import { useState } from "react";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/dropzone";
import { MAX_FILE_SIZE, REACT_DROPZONE_ACCEPT } from "@/constants";

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="min-h-screen flex justify-center items-center">
      <Dropzone
        accept={REACT_DROPZONE_ACCEPT}
        className="w-full max-w-md"
        onDrop={(acceptedFiles) => setFiles(acceptedFiles)}
        src={files}
        maxSize={MAX_FILE_SIZE}
      >
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>
    </div>
  );
}
