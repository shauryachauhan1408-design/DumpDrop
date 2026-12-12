import { toast } from "sonner";
import { joinRoom } from "trystero";
import {
  TRYSTERO_ACTION_NAMESPACE,
  TRYSTERO_APP_ID,
  TRYSTERO_IDENTITY,
  TRYSTERO_MAX_USERS,
} from "@/constants";
import type { FileMeta, Hash, User } from "@/types";
import { hashPassword } from "./password";

export const createOrJoinRoom = (roomId: string) => {
  const room = joinRoom(
    {
      appId: TRYSTERO_APP_ID,
      identity: TRYSTERO_IDENTITY,
      maxUsers: TRYSTERO_MAX_USERS,
      turnConfig: [
        {
          urls: "stun:stun.relay.metered.ca:80",
        },
        {
          urls: "turn:global.relay.metered.ca:80",
          username: process.env.NEXT_PUBLIC_TURN_USERNAME,
          credential: process.env.NEXT_PUBLIC_TURN_PASSWORD,
        },
        {
          urls: "turn:global.relay.metered.ca:80?transport=tcp",
          username: process.env.NEXT_PUBLIC_TURN_USERNAME,
          credential: process.env.NEXT_PUBLIC_TURN_PASSWORD,
        },
        {
          urls: "turn:global.relay.metered.ca:443",
          username: process.env.NEXT_PUBLIC_TURN_USERNAME,
          credential: process.env.NEXT_PUBLIC_TURN_PASSWORD,
        },
        {
          urls: "turns:global.relay.metered.ca:443?transport=tcp",
          username: process.env.NEXT_PUBLIC_TURN_USERNAME,
          credential: process.env.NEXT_PUBLIC_TURN_PASSWORD,
        },
      ],
    },
    roomId,
  );

  const fileDrop = room.makeAction<File>(TRYSTERO_ACTION_NAMESPACE.file);
  const user = room.makeAction<User>(TRYSTERO_ACTION_NAMESPACE.user);
  const auth = room.makeAction<Hash>(TRYSTERO_ACTION_NAMESPACE.auth);

  room.onError((error) => {
    toast.error(error.message);
  });

  return {
    roomId,
    leaveRoom: () => room.leave(),
    onRoomUserJoin: room.onUserJoin,
    onFileMessage: fileDrop.onMessage,
    onFileDownloadProgress: fileDrop.onReceiveProgress,
    onUserMessage: user.onMessage,
    onHashMessage: auth.onMessage,
    sendHash: async (password: string, target: string) => {
      const hashed = await hashPassword(password);
      await auth.send({ hash: hashed }, { target: target });
    },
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
