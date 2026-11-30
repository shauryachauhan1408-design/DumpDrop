"use client";
import { useState } from "react";
import { joinRoom } from "trystero";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/dropzone";
import { Button } from "@/components/ui/button";
import {
  MAX_FILE_SIZE,
  REACT_DROPZONE_ACCEPT,
  TRYSTERO_APP_ID,
} from "@/constants";
import { createRoomId } from "@/lib/room";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const roomId = createRoomId();
  const handleShare = async () => {
    if (!file) return;
    try {
      const room = joinRoom({ appId: TRYSTERO_APP_ID }, roomId);
      const fileSharing = room.makeAction("file-sharing");

      room.onPeerJoin(async () => {
        await fileSharing.send(file, {
          metadata: {
            mimeType: file.type,
            fileName: file.name,
            size: file.size,
          },
        });
      });
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className="min-h-screen flex justify-center items-center">
      <Dropzone
        accept={REACT_DROPZONE_ACCEPT}
        className="w-full max-w-md"
        onDrop={(acceptedFiles) => setFile(acceptedFiles[0])}
        maxSize={MAX_FILE_SIZE}
      >
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>
      <div>{roomId}</div>
      <Button onClick={handleShare}>Share</Button>
    </div>
  );
}
