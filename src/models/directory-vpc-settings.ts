import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryVpcSettings = {
  /** The identifier of the VPC in which to create the directory. */
  vpcId: string;
  /**
   * The identifiers of the subnets for the directory servers. The two subnets must be in different
   * Availability Zones. Directory Service creates a directory server and a DNS server in each of
   * these subnets.
   */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryVpcSettingsSchema: Schema<DirectoryVpcSettings> = s.object<DirectoryVpcSettings>(
  {
    vpcId: s.string(),
    subnetIds: s.array(s.string()),
    _keysMap: {
      vpcId: "VpcId",
      subnetIds: "SubnetIds",
    },
  },
  { additionalProperties: s.json() },
);
