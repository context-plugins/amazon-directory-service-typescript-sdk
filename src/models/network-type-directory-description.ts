import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The network type of the directory. */
export const NetworkTypeDirectoryDescription = {
  DualStack: "Dual-stack",
  IPv4: "IPv4",
  IPv6: "IPv6",
} as const;
export type NetworkTypeDirectoryDescription =
  | (typeof NetworkTypeDirectoryDescription)[keyof typeof NetworkTypeDirectoryDescription]
  | (string & {});

export const networkTypeDirectoryDescriptionSchema: EnumSchema<NetworkTypeDirectoryDescription> =
  s.enumOf<NetworkTypeDirectoryDescription>(NetworkTypeDirectoryDescription);
