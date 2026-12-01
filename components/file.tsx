import { DownloadIcon, FileIcon } from "@phosphor-icons/react";
import Link from "next/link";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";

type RecieveFile = {
  fileName: string;
  fileSize: number;
  mimeType: string;
  downloadUrl: string;
};

export function File({
  file: { downloadUrl, fileName, fileSize },
}: {
  file: RecieveFile;
}) {
  return (
    <Attachment state="idle" className="w-full">
      <AttachmentMedia>
        <FileIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{fileName}</AttachmentTitle>
        <AttachmentDescription>
          {fileName.split(".")[1].toUpperCase()} ·
          {(fileSize / (1024 * 1024)).toFixed(2)} MB
        </AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label={`Download ${fileName}`}>
          <Link href={downloadUrl} download={fileName}>
            <DownloadIcon />
          </Link>
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  );
}
