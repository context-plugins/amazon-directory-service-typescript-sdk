import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The network type for your directory. Simple AD supports IPv4 and Dual-stack only. */
export const NetworkTypeCreateDirectoryRequest = {
  DualStack: "Dual-stack",
  IPv4: "IPv4",
  IPv6: "IPv6",
} as const;
export type NetworkTypeCreateDirectoryRequest =
  | (typeof NetworkTypeCreateDirectoryRequest)[keyof typeof NetworkTypeCreateDirectoryRequest]
  | (string & {});

export const networkTypeCreateDirectoryRequestSchema: EnumSchema<NetworkTypeCreateDirectoryRequest> =
  s.enumOf<NetworkTypeCreateDirectoryRequest>(NetworkTypeCreateDirectoryRequest);
