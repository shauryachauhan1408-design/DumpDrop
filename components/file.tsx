import { ArrowDownIcon, FileIcon } from "@phosphor-icons/react";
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
import type { FileMetaWithDownload } from "@/types";

export function File({
  file: { downloadUrl, size, filename },
}: {
  file: FileMetaWithDownload;
}) {
  return (
    <Attachment state="idle" className="w-full mt-2">
      <AttachmentMedia>
        <FileIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>{filename}</AttachmentTitle>
        <AttachmentDescription>
          {filename.split(".")[1].toUpperCase()} ·
          {(size / (1024 * 1024)).toFixed(2)} MB
        </AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label={`Download ${filename}`}>
          <Link href={downloadUrl} download={filename}>
            <ArrowDownIcon />
          </Link>
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  );
}
