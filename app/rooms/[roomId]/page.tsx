"use client";
import { ArrowDownIcon } from "@phosphor-icons/react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { File } from "@/components/file";
import { ProgressBar } from "@/components/progress-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { hashPassword } from "@/lib/password";
import { createOrJoinRoom } from "@/lib/room";
import type { FileMeta, FileMetaWithDownload, User } from "@/types";

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as string;
  const [files, setFiles] = useState<FileMetaWithDownload[]>([]);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [password, setPassword] = useState<string | undefined>(undefined);
  const [user, setUser] = useState<User | null>(null);
  const room = useRef<ReturnType<typeof createOrJoinRoom> | null>(null);

  const handleDownload = async () => {
    try {
      await room.current?.leaveRoom();
      room.current = createOrJoinRoom(roomId);

      room.current.onFileDownloadProgress((progress) => {
        setDownloadProgress(progress * 100);
      });

      room.current.onHashMessage(async (data) => {
        if (!password) {
          await room.current?.leaveRoom();
          toast.error("Password is required for this share.");
          return;
        }
        const hashed = await hashPassword(password);
        if (data.hash !== hashed) {
          await room.current?.leaveRoom();
          toast.error("Password is wrong. Try again");
          return;
        }
        toast.success("Password is correct.");
      });

      room.current.onUserMessage((data) => {
        setUser({ ...data });
      });

      room.current.onFileMessage((data, { metadata }) => {
        const blob = new Blob([data as BlobPart], {
          type: (metadata as FileMeta).mime,
        });
        setFiles((prev) => [
          ...prev,
          { ...(metadata as FileMeta), downloadUrl: URL.createObjectURL(blob) },
        ]);
      });
    } catch (error) {
      if (error instanceof Error) {
        toast.error(error.message);
        return;
      }
      toast.error("Something went wrong!");
    }
  };
  return (
    <div className="mx-auto min-h-screen justify-center flex w-full max-w-sm flex-col gap-2 py-12">
      {!downloadProgress ? (
        <div className="flex bg-white p-2 rounded-md">
          <Input
            id="password-input"
            type="password"
            placeholder="Password (Optional)"
            onChange={(e) => setPassword(e.target.value)}
            className="border-none bg-transparent shadow-none"
          />
          <Button onClick={handleDownload}>
            <ArrowDownIcon /> Download
          </Button>
        </div>
      ) : (
        <div>
          <div className="flex justify-center items-center m-4">
            <Image
              src={`https://api.dicebear.com/11.x/lorelei/svg?seed=${user?.username}`}
              alt="Avatar"
              width={36}
              height={36}
              unoptimized
            />
            <span>
              <span className="font-semibold">
                {user?.username.toUpperCase()}{" "}
              </span>
              shared{" "}
              <span className="font-semibold">{user?.totalSharedFiles} </span>{" "}
              files
            </span>
          </div>
          <ProgressBar value={downloadProgress} />
          {files.map((file) => (
            <File file={file} key={file.filename} />
          ))}
        </div>
      )}
    </div>
  );
}
