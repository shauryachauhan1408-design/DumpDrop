"use client";
import { CopyIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { toast } from "sonner";
import { joinRoom, type Room } from "trystero";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/dropzone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MAX_FILE_SIZE,
  REACT_DROPZONE_ACCEPT,
  TRYSTERO_APP_ID,
} from "@/constants";
import { createRoomId } from "@/lib/room";

let room: Room | null = null;
export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [downloadUrl, setDownloadUrl] = useState("");
  const [password, setPassword] = useState<string | undefined>(undefined);

  const handleShare = async () => {
    if (room) {
      room.leave();
      room = null;
    }
    try {
      const roomId = createRoomId();
      room = joinRoom(
        { appId: TRYSTERO_APP_ID, password: password?.trim() },
        roomId,
      );
      room.onError((err) => toast.error(err.message));
      const fileSharing = room.makeAction("file-sharing");

      setDownloadUrl(`${window.location.href}rooms/${roomId}`);

      if (typeof navigator !== "undefined" && navigator.share) {
        navigator.share({
          title: "Share DumpDrop URL",
          url: `${window.location.href}rooms/${roomId}`,
        });
        setDownloadUrl("");
      }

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

  const handleDropZoneError = (err: Error) => {
    toast.error(err.message);
  };
  const handleCopy = () => {
    if (!downloadUrl) return;

    navigator.clipboard.writeText(downloadUrl);

    return toast.success("DumpDrop URL copied");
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
        className="w-full max-w-md md:max-w-lg bg-white/35 border-none backdrop-blur-md"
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
        <div className="flex gap-2 w-full max-w-md md:max-w-lg bg-white/35 border-none backdrop-blur-md p-2 rounded-md">
          <Input
            id="password-input"
            type="password"
            placeholder="Password (Optional)"
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button onClick={handleShare}>Share</Button>
        </div>
      )}
      {downloadUrl && (
        <div className="flex gap-2 w-full max-w-md md:max-w-lg bg-white/35 border-none backdrop-blur-md p-2 rounded-md">
          <Button variant="ghost" className="flex-1" onClick={handleCopy}>
            <CopyIcon />
            Copy DumpDrop URL
          </Button>
        </div>
      )}
    </div>
  );
}
