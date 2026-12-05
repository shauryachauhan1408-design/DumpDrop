export type User = {
  username: string;
  totalSharedFiles: number;
};

export type FileMeta = {
  filename: string;
  mime: string;
  size: number;
};

export type Hash = {
  hash: string;
};

export type FileMetaWithDownload = FileMeta & {
  downloadUrl: string;
};
