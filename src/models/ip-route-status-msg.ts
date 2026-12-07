import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the IP address block. */
export const IpRouteStatusMsg = {
  Adding: "Adding",
  Added: "Added",
  Removing: "Removing",
  Removed: "Removed",
  AddFailed: "AddFailed",
  RemoveFailed: "RemoveFailed",
} as const;
export type IpRouteStatusMsg = (typeof IpRouteStatusMsg)[keyof typeof IpRouteStatusMsg] | (string & {});

export const ipRouteStatusMsgSchema: EnumSchema<IpRouteStatusMsg> =
  s.enumOf<IpRouteStatusMsg>(IpRouteStatusMsg);
