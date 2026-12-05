"use client";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { ActionError } from "trystero";
import {
  Dropzone,
  DropzoneContent,
  DropzoneEmptyState,
} from "@/components/dropzone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User } from "@/components/user";
import { MAX_FILE_SIZE, REACT_DROPZONE_ACCEPT } from "@/constants";
import { createOrJoinRoom } from "@/lib/room";
import { getUserName } from "@/lib/usernames";

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [password, setPassword] = useState<string | undefined>(undefined);
  const [username, setUserName] = useState("");
  const room = useRef<ReturnType<typeof createOrJoinRoom> | null>(null);

  useEffect(() => {
    const savedUsername = sessionStorage.getItem("username");
    if (savedUsername) {
      setUserName(savedUsername);
    } else {
      const newUsername = getUserName();
      sessionStorage.setItem("username", newUsername);
      setUserName(newUsername);
    }
  }, []);

  const handleShare = async () => {
    try {
      await room.current?.leaveRoom();
      const roomId = crypto.randomUUID();
      room.current = createOrJoinRoom(roomId);

      navigator.clipboard
        .writeText(`${window.location.href}rooms/${room.current.roomId}`)
        .then(() => toast.success("DumpDrop URL copied!"));

      room.current.onRoomUserJoin(async ({ userId }) => {
        try {
          if (password?.trim()) {
            await room.current?.sendHash(password.trim(), userId);
          }
          await room.current?.sendUser({
            username: username,
            totalSharedFiles: files.length,
          });
          await room.current?.sendFiles(files, userId);
        } catch (error) {
          const actionErr = error as ActionError;
          toast.error(actionErr.message);
        }
      });
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
        return;
      }
      toast.error("Something went wrong!");
    }
  };

  const handleDropZoneError = (err: Error) => {
    toast.error(err.message);
  };

  return (
    <div className="min-h-screen flex flex-col gap-2 justify-center items-center">
      <h1 className="lined-display text-balance  text-4xl leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        Drop your files.
      </h1>
      <h1 className="lined-display text-balance text-4xl leading-[1.05] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
        We'll take it from here.
      </h1>
      <User username={username} />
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
    </div>
  );
}
