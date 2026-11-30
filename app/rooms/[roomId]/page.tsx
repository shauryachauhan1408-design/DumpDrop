"use client";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { joinRoom } from "trystero";
import { TRYSTERO_APP_ID } from "@/constants";
import type { FileMetadata } from "@/types";

export default function Room() {
  const params = useParams();
  const roomId = params.roomId as string;
  useEffect(() => {
    if (!roomId) return;
    const room = joinRoom({ appId: TRYSTERO_APP_ID }, roomId);
    const fileSharing = room.makeAction("file-sharing");

    fileSharing.onMessage((data, { metadata }) => {
      const fileMetaData = metadata as FileMetadata | undefined;
      if (!fileMetaData) return;
      const blob = new Blob([data as BlobPart], {
        type: fileMetaData.mimeType,
      });
      const url = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");
      downloadLink.href = url;
      downloadLink.download = fileMetaData.fileName;

      downloadLink.click();
      URL.revokeObjectURL(url);
    });

    return () => {
      room.leave();
    };
  }, [roomId]);
  return <div>Download is starting...</div>;
}
