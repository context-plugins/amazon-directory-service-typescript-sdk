import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryVpcSettingsDescription = {
  /** The identifier of the VPC that the directory is in. */
  vpcId?: string;
  /** The identifiers of the subnets for the directory servers. */
  subnetIds?: string[];
  /** The domain controller security group identifier for the directory. */
  securityGroupId?: string;
  /** The list of Availability Zones that the directory is in. */
  availabilityZones?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryVpcSettingsDescriptionSchema: Schema<DirectoryVpcSettingsDescription> =
  s.object<DirectoryVpcSettingsDescription>(
    {
      vpcId: s.optional(s.string()),
      subnetIds: s.optional(s.array(s.string())),
      securityGroupId: s.optional(s.string()),
      availabilityZones: s.optional(s.array(s.string())),
      _keysMap: {
        vpcId: "VpcId",
        subnetIds: "SubnetIds",
        securityGroupId: "SecurityGroupId",
        availabilityZones: "AvailabilityZones",
      },
    },
    { additionalProperties: s.json() },
  );
