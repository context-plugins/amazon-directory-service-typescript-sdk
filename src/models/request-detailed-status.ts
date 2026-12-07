import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RequestDetailedStatus = {
  Requested: "Requested",
  Updating: "Updating",
  Updated: "Updated",
  Failed: "Failed",
  Default: "Default",
} as const;
export type RequestDetailedStatus =
  | (typeof RequestDetailedStatus)[keyof typeof RequestDetailedStatus]
  | (string & {});

export const requestDetailedStatusSchema: EnumSchema<RequestDetailedStatus> =
  s.enumOf<RequestDetailedStatus>(RequestDetailedStatus);
