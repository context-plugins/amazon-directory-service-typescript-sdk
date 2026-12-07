import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryConnectSettingsDescription = {
  /** The identifier of the VPC that the AD Connector is in. */
  vpcId?: string;
  /** A list of subnet identifiers in the VPC that the AD Connector is in. */
  subnetIds?: string[];
  /** The user name of the service account in your self-managed directory. */
  customerUserName?: string;
  /** The security group identifier for the AD Connector directory. */
  securityGroupId?: string;
  /** The Availability Zones that the directory is in. */
  availabilityZones?: string[];
  /** The IP addresses of the AD Connector servers. */
  connectIps?: string[];
  /** The IPv6 addresses of the AD Connector servers. */
  connectIpsV6?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryConnectSettingsDescriptionSchema: Schema<DirectoryConnectSettingsDescription> =
  s.object<DirectoryConnectSettingsDescription>(
    {
      vpcId: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      customerUserName: s.optional(s.string()),
      securityGroupId: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.string())),
      connectIps: s.optional(s.array(s.string())),
      connectIpsV6: s.optional(s.array(s.string())),
      _keysMap: {
        vpcId: "VpcId",
        subnetIds: "SubnetIds",
        customerUserName: "CustomerUserName",
        securityGroupId: "SecurityGroupId",
        availabilityZones: "AvailabilityZones",
        connectIps: "ConnectIps",
        connectIpsV6: "ConnectIpsV6",
      },
    },
    { additionalProperties: s.json() },
  );
