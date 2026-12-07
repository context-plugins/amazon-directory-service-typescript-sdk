import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target network type for the directory update. */
export const NetworkTypeNetworkUpdateSettings = {
  DualStack: "Dual-stack",
  IPv4: "IPv4",
  IPv6: "IPv6",
} as const;
export type NetworkTypeNetworkUpdateSettings =
  | (typeof NetworkTypeNetworkUpdateSettings)[keyof typeof NetworkTypeNetworkUpdateSettings]
  | (string & {});

export const networkTypeNetworkUpdateSettingsSchema: EnumSchema<NetworkTypeNetworkUpdateSettings> =
  s.enumOf<NetworkTypeNetworkUpdateSettings>(NetworkTypeNetworkUpdateSettings);
