import { joyful } from "joyful";

export const getUserName = () => {
  return joyful({
    pattern: ["adjective", "animal"],
    separator: " ",
  });
};
