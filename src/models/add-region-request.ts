import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryVpcSettingsSchema, type DirectoryVpcSettings } from "./directory-vpc-settings.js";

export type AddRegionRequest = {
  /** The identifier of the directory to which you want to add Region replication. */
  directoryId: string;
  /**
   * The name of the Region where you want to add domain controllers for replication. For example,
   * us-east-1.
   */
  regionName: string;
  vpcSettings: DirectoryVpcSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addRegionRequestSchema: Schema<AddRegionRequest> = s.object<AddRegionRequest>(
  {
    directoryId: s.string(),
    regionName: s.string(),
    vpcSettings: directoryVpcSettingsSchema,
    _keysMap: {
      directoryId: "DirectoryId",
      regionName: "RegionName",
      vpcSettings: "VPCSettings",
    },
  },
  { additionalProperties: s.json() },
);
