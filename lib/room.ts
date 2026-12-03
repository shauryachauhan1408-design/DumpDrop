import { joinRoom } from "trystero";
import {
  TRYSTERO_ACTION_NAMESPACE,
  TRYSTERO_APP_ID,
  TRYSTERO_IDENTITY,
  TRYSTERO_MAX_USERS,
} from "@/constants";
import type { FileMeta, User } from "@/types";

export const createOrJoinRoom = (roomId: string, password?: string) => {
  const room = joinRoom(
    {
      appId: TRYSTERO_APP_ID,
      identity: TRYSTERO_IDENTITY,
      maxUsers: TRYSTERO_MAX_USERS,
      password: password || undefined,
    },
    roomId,
  );

  const fileDrop = room.makeAction<File>(TRYSTERO_ACTION_NAMESPACE.file);
  const user = room.makeAction<User>(TRYSTERO_ACTION_NAMESPACE.user);

  return {
    roomId,
    leaveRoom: () => room.leave(),
    onRoomUserJoin: room.onUserJoin,
    onRoomError: room.onError,
    onFileMessage: fileDrop.onMessage,
    onFileDownloadProgress: fileDrop.onReceiveProgress,
    onUserMessage: user.onMessage,
    sendFiles: async (files: File[], target: string) => {
      await Promise.all(
        files.map((file) =>
          fileDrop.send(file, {
            target: target,
            metadata: {
              filename: file.name,
              mime: file.type,
              size: file.size,
            } as FileMeta,
          }),
        ),
      );
    },
    sendUser: async (usermeta: User) => {
      await user.send({
        username: usermeta.username,
        totalSharedFiles: usermeta.totalSharedFiles,
      });
    },
  };
};
