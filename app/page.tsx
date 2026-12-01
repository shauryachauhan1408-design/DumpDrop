"use client";
import { CopyIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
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
  const [files, setFiles] = useState<File[]>([]);
  const [downloadUrl, setDownloadUrl] = useState("");

  useEffect(() => {
    const handleShare = async () => {
      if (files.length === 0) return;
      try {
        const roomId = createRoomId();
        const room = joinRoom({ appId: TRYSTERO_APP_ID }, roomId);
        const fileSharing = room.makeAction("file-sharing");

        setDownloadUrl(`${window.location.href}/rooms/${roomId}`);

        room.onUserJoin(async () => {
          await Promise.all(
            files.map((file) => {
              return fileSharing.send(file, {
                metadata: {
                  fileName: file.name,
                  fileSize: file.size,
                  mimeType: file.type,
                },
              });
            }),
          );
        });
      } catch (error) {
        console.error(error);
        toast.error("Something went wrong");
      }
    };
    handleShare();
  }, [files]);

  const handleDropZoneError = (err: Error) => {
    toast.error(err.message);
  };
  const handleCopy = () => {
    if (!downloadUrl) return;

    navigator.clipboard.writeText(downloadUrl);

    return toast.success("Download link copied");
  };
  return (
    <div className="min-h-screen flex flex-col gap-2 justify-center items-center">
      <h1 className="lined-display text-balance  text-4xl leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        Drop your files.
      </h1>
      <h1 className="lined-display text-balance text-4xl leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        We'll take it from here.
      </h1>
      <Dropzone
        accept={REACT_DROPZONE_ACCEPT}
        className="w-full max-w-md md:max-w-lg bg-white/35 border-none backdrop-blur-md rounded-none"
        onDrop={(acceptedFiles) => setFiles(acceptedFiles)}
        onError={handleDropZoneError}
        maxSize={MAX_FILE_SIZE}
        src={files}
        maxFiles={0}
      >
        <DropzoneEmptyState />
        <DropzoneContent />
      </Dropzone>
      {files.length > 0 && (
        <Button
          className="w-full max-w-md text-muted-foreground md:max-w-lg bg-white/35 border-none border-2 px-4 py-2 hover:cursor-copy hover:bg-white/45 backdrop-blur-md flex gap-2 justify-center items-center "
          onClick={handleCopy}
        >
          <CopyIcon />
          <span>{downloadUrl}</span>
        </Button>
      )}
    </div>
  );
}
