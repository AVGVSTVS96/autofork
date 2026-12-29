import { blake2b } from "@noble/hashes/blake2.js";
import nacl from "tweetnacl";

export const seal = (value: string, { key, key_id }: { key: string; key_id: string }) => {
  const recipient = Buffer.from(key, "base64");
  const ephemeral = nacl.box.keyPair();
  const nonce = blake2b(Buffer.concat([ephemeral.publicKey, recipient]), { dkLen: 24 });
  const boxed = nacl.box(new TextEncoder().encode(value), nonce, recipient, ephemeral.secretKey);

  return {
    encrypted_value: Buffer.concat([ephemeral.publicKey, boxed]).toString("base64"),
    key_id,
  };
};
