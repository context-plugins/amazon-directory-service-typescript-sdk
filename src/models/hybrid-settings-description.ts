import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HybridSettingsDescription = {
  /** The IP addresses of the DNS servers in your self-managed AD environment. */
  selfManagedDnsIpAddrs?: string[];
  /**
   * The identifiers of the self-managed instances with SSM used for hybrid directory operations.
   */
  selfManagedInstanceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hybridSettingsDescriptionSchema: Schema<HybridSettingsDescription> =
  s.object<HybridSettingsDescription>(
    {
      selfManagedDnsIpAddrs: s.optional(s.array(s.string())),
      selfManagedInstanceIds: s.optional(s.array(s.string())),
      _keysMap: {
        selfManagedDnsIpAddrs: "SelfManagedDnsIpAddrs",
        selfManagedInstanceIds: "SelfManagedInstanceIds",
      },
    },
    { additionalProperties: s.json() },
  );
