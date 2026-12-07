import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overall status of the request to update the directory setting request. If the directory
 * setting is deployed in more than one region, and the request fails in any region, the overall
 * status is Failed.
 */
export const RequestStatus = {
  Requested: "Requested",
  Updating: "Updating",
  Updated: "Updated",
  Failed: "Failed",
  Default: "Default",
} as const;
export type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus] | (string & {});

export const requestStatusSchema: EnumSchema<RequestStatus> = s.enumOf<RequestStatus>(RequestStatus);
