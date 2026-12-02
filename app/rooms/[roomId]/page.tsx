"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { joinRoom } from "trystero";
import { File } from "@/components/file";
import { ProgressBar } from "@/components/progress-bar";
import { TRYSTERO_APP_ID } from "@/constants";
import type { FileMetadata, RecieveFile } from "@/types";

export default function Room() {
  const params = useParams();
  const roomId = params.roomId as string;
  const [files, setFiles] = useState<RecieveFile[]>([]);
  const [downloadProgress, setDownloadProgress] = useState(0);

  useEffect(() => {
    if (!roomId) return;
    const room = joinRoom({ appId: TRYSTERO_APP_ID }, roomId);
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

    return () => {
      room.leave();
    };
  }, [roomId]);
  return (
    <div className="mx-auto min-h-screen justify-center flex w-full max-w-sm flex-col gap-2 py-12">
      <ProgressBar value={downloadProgress} />
      {files.length > 0 ? (
        files.map((file) => <File file={file} key={file.fileName} />)
      ) : (
        <span className="text-black text-center">Room expired!</span>
      )}
    </div>
  );
}
