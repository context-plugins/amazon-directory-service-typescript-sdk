import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  networkTypeNetworkUpdateSettingsSchema,
  type NetworkTypeNetworkUpdateSettings,
} from "./network-type-network-update-settings.js";

export type NetworkUpdateSettings = {
  /** The target network type for the directory update. */
  networkType?: NetworkTypeNetworkUpdateSettings;
  /**
   * IPv6 addresses of DNS servers or domain controllers in the self-managed directory. Required
   * only when updating an AD Connector directory.
   */
  customerDnsIpsV6?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkUpdateSettingsSchema: Schema<NetworkUpdateSettings> = s.object<NetworkUpdateSettings>(
  {
    networkType: s.optional(s.lazy(() => networkTypeNetworkUpdateSettingsSchema)),
    customerDnsIpsV6: s.optional(s.array(s.string())),
    _keysMap: {
      networkType: "NetworkType",
      customerDnsIpsV6: "CustomerDnsIpsV6",
    },
  },
  { additionalProperties: s.json() },
);
