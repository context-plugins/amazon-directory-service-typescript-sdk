import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryConnectSettings = {
  /** The identifier of the VPC in which the AD Connector is created. */
  vpcId: string;
  /** A list of subnet identifiers in the VPC in which the AD Connector is created. */
  subnetIds: string[];
  /** The IP addresses of DNS servers or domain controllers in your self-managed directory. */
  customerDnsIps?: string[];
  /** The IPv6 addresses of DNS servers or domain controllers in your self-managed directory. */
  customerDnsIpsV6?: string[];
  /**
   * The user name of an account in your self-managed directory that is used to connect to the
   * directory. This account must have the following permissions: Read users and groups Create
   * computer objects Join computers to the domain
   */
  customerUserName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryConnectSettingsSchema: Schema<DirectoryConnectSettings> =
  s.object<DirectoryConnectSettings>(
    {
      vpcId: s.string(),
      subnetIds: s.array(s.string()),
      customerDnsIps: s.optional(s.array(s.string())),
      customerDnsIpsV6: s.optional(s.array(s.string())),
      customerUserName: s.string(),
      _keysMap: {
        vpcId: "VpcId",
        subnetIds: "SubnetIds",
        customerDnsIps: "CustomerDnsIps",
        customerDnsIpsV6: "CustomerDnsIpsV6",
        customerUserName: "CustomerUserName",
      },
    },
    { additionalProperties: s.json() },
  );
