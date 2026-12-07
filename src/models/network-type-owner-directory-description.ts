import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Network type of the directory in the directory owner account. */
export const NetworkTypeOwnerDirectoryDescription = {
  DualStack: "Dual-stack",
  IPv4: "IPv4",
  IPv6: "IPv6",
} as const;
export type NetworkTypeOwnerDirectoryDescription =
  | (typeof NetworkTypeOwnerDirectoryDescription)[keyof typeof NetworkTypeOwnerDirectoryDescription]
  | (string & {});

export const networkTypeOwnerDirectoryDescriptionSchema: EnumSchema<NetworkTypeOwnerDirectoryDescription> =
  s.enumOf<NetworkTypeOwnerDirectoryDescription>(NetworkTypeOwnerDirectoryDescription);
