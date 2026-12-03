export type User = {
  username: string;
  totalSharedFiles: number;
};

export type FileMeta = {
  filename: string;
  mime: string;
  size: number;
};

export type FileMetaWithDownload = FileMeta & {
  downloadUrl: string;
};
