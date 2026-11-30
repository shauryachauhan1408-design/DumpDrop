import { joyful } from "joyful";

export const createRoomId = () => {
  return joyful({
    pattern: ["mythology", "emotion"],
    separator: "-",
  });
};
