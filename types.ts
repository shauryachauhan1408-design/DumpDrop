export interface FileMetadata {
  fileName: string;
  fileSize: number;
  mimeType: string;
}

export interface RecieveFile extends FileMetadata {
  downloadUrl: string;
}
