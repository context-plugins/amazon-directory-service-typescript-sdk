import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network type for your directory. The default value is IPv4 or IPv6 based on the provided
 * subnet capabilities.
 */
export const NetworkType = {
  DualStack: "Dual-stack",
  IPv4: "IPv4",
  IPv6: "IPv6",
} as const;
export type NetworkType = (typeof NetworkType)[keyof typeof NetworkType] | (string & {});

export const networkTypeSchema: EnumSchema<NetworkType> = s.enumOf<NetworkType>(NetworkType);
