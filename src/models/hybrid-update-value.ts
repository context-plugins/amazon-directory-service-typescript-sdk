import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HybridUpdateValue = {
  /**
   * The identifiers of the self-managed instances with SSM in the hybrid directory configuration.
   */
  instanceIds?: string[];
  /**
   * The IP addresses of the DNS servers or domain controllers in the hybrid directory
   * configuration.
   */
  dnsIps?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hybridUpdateValueSchema: Schema<HybridUpdateValue> = s.object<HybridUpdateValue>(
  {
    instanceIds: s.optional(s.array(s.string())),
    dnsIps: s.optional(s.array(s.string())),
    _keysMap: {
      instanceIds: "InstanceIds",
      dnsIps: "DnsIps",
    },
  },
  { additionalProperties: s.json() },
);
