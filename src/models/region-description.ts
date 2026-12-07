import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryVpcSettingsSchema, type DirectoryVpcSettings } from "./directory-vpc-settings.js";
import { regionTypeSchema, type RegionType } from "./region-type.js";
import { statusRegionDescriptionSchema, type StatusRegionDescription } from "./status-region-description.js";

export type RegionDescription = {
  /** The identifier of the directory. */
  directoryId?: string;
  /** The name of the Region. For example, us-east-1. */
  regionName?: string;
  /** Specifies whether the Region is the primary Region or an additional Region. */
  regionType?: RegionType;
  /** The status of the replication process for the specified Region. */
  status?: StatusRegionDescription;
  vpcSettings?: DirectoryVpcSettings;
  /**
   * The desired number of domain controllers in the specified Region for the specified directory.
   */
  desiredNumberOfDomainControllers?: number;
  /** Specifies when the Region replication began. */
  launchTime?: Date;
  /** The date and time that the Region status was last updated. */
  statusLastUpdatedDateTime?: Date;
  /** The date and time that the Region description was last updated. */
  lastUpdatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionDescriptionSchema: Schema<RegionDescription> = s.object<RegionDescription>(
  {
    directoryId: s.optional(s.string()),
    regionName: s.optional(s.string()),
    regionType: s.optional(s.lazy(() => regionTypeSchema)),
    status: s.optional(s.lazy(() => statusRegionDescriptionSchema)),
    vpcSettings: s.optional(s.lazy(() => directoryVpcSettingsSchema)),
    desiredNumberOfDomainControllers: s.optional(s.int()),
    launchTime: s.optional(s.dateTime()),
    statusLastUpdatedDateTime: s.optional(s.dateTime()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    _keysMap: {
      directoryId: "DirectoryId",
      regionName: "RegionName",
      regionType: "RegionType",
      status: "Status",
      vpcSettings: "VpcSettings",
      desiredNumberOfDomainControllers: "DesiredNumberOfDomainControllers",
      launchTime: "LaunchTime",
      statusLastUpdatedDateTime: "StatusLastUpdatedDateTime",
      lastUpdatedDateTime: "LastUpdatedDateTime",
    },
  },
  { additionalProperties: s.json() },
);
