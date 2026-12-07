import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the directory settings for which to retrieve information. */
export const StatusDescribeSettingsRequest = {
  Requested: "Requested",
  Updating: "Updating",
  Updated: "Updated",
  Failed: "Failed",
  Default: "Default",
} as const;
export type StatusDescribeSettingsRequest =
  | (typeof StatusDescribeSettingsRequest)[keyof typeof StatusDescribeSettingsRequest]
  | (string & {});

export const statusDescribeSettingsRequestSchema: EnumSchema<StatusDescribeSettingsRequest> =
  s.enumOf<StatusDescribeSettingsRequest>(StatusDescribeSettingsRequest);
