import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HybridCustomerInstancesSettings = {
  /**
   * The IP addresses of the DNS servers or domain controllers in your self-managed AD environment.
   */
  customerDnsIps: string[];
  /** The identifiers of the self-managed instances with SSM used in hybrid directory. */
  instanceIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hybridCustomerInstancesSettingsSchema: Schema<HybridCustomerInstancesSettings> =
  s.object<HybridCustomerInstancesSettings>(
    {
      customerDnsIps: s.array(s.string()),
      instanceIds: s.array(s.string()),
      _keysMap: {
        customerDnsIps: "CustomerDnsIps",
        instanceIds: "InstanceIds",
      },
    },
    { additionalProperties: s.json() },
  );
