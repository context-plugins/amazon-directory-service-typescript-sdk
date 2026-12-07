import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The network type for your domain. The default value is IPv4 or IPv6 based on the provided subnet
 * capabilities.
 */
export const NetworkTypeCreateMicrosoftAdRequest = {
  DualStack: "Dual-stack",
  IPv4: "IPv4",
  IPv6: "IPv6",
} as const;
export type NetworkTypeCreateMicrosoftAdRequest =
  | (typeof NetworkTypeCreateMicrosoftAdRequest)[keyof typeof NetworkTypeCreateMicrosoftAdRequest]
  | (string & {});

export const networkTypeCreateMicrosoftAdRequestSchema: EnumSchema<NetworkTypeCreateMicrosoftAdRequest> =
  s.enumOf<NetworkTypeCreateMicrosoftAdRequest>(NetworkTypeCreateMicrosoftAdRequest);
