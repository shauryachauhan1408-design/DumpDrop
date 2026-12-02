"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { joinRoom, type Room } from "trystero";
import { File } from "@/components/file";
import { ProgressBar } from "@/components/progress-bar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TRYSTERO_APP_ID } from "@/constants";
import type { FileMetadata, RecieveFile } from "@/types";

let room: Room | null = null;

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as string;
  const [files, setFiles] = useState<RecieveFile[]>([]);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [password, setPassword] = useState<string | undefined>(undefined);

  const handleDownload = () => {
    if (room) {
      room.leave();
      room = null;
    }
    room = joinRoom({ appId: TRYSTERO_APP_ID, password: password }, roomId);
    room.onError((err) => toast.error(err.message));
    const fileSharing = room.makeAction("file-sharing");

    fileSharing.onReceiveProgress((progress) =>
      setDownloadProgress(progress * 100),
    );
    fileSharing.onMessage((data, { metadata }) => {
      const fileMetaData = metadata as FileMetadata | undefined;
      if (!fileMetaData) return;
      const blob = new Blob([data as BlobPart], {
        type: fileMetaData.mimeType,
      });
      const downloadUrl = URL.createObjectURL(blob);
      setFiles((prev) => [...prev, { ...fileMetaData, downloadUrl }]);
    });
  };
  return (
    <div className="mx-auto min-h-screen justify-center flex w-full max-w-sm flex-col gap-2 py-12">
      <div className="flex gap-2 w-full max-w-md md:max-w-lg bg-white/35 border-none backdrop-blur-md p-2 rounded-md">
        <Input
          id="password-input"
          type="password"
          placeholder="Password (Optional)"
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button onClick={handleDownload}>Download</Button>
      </div>
      {downloadProgress > 0 && <ProgressBar value={downloadProgress} />}
      {files.length > 0 &&
        files.map((file) => <File file={file} key={file.fileName} />)}
    </div>
  );
}
