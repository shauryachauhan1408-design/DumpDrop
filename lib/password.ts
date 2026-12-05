import { sha256 } from "hash-wasm";

export const hashPassword = async (password: string) => {
  return await sha256(password);
};
