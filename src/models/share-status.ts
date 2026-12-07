import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current directory status of the shared Managed Microsoft AD directory. */
export const ShareStatus = {
  Shared: "Shared",
  PendingAcceptance: "PendingAcceptance",
  Rejected: "Rejected",
  Rejecting: "Rejecting",
  RejectFailed: "RejectFailed",
  Sharing: "Sharing",
  ShareFailed: "ShareFailed",
  Deleted: "Deleted",
  Deleting: "Deleting",
} as const;
export type ShareStatus = (typeof ShareStatus)[keyof typeof ShareStatus] | (string & {});

export const shareStatusSchema: EnumSchema<ShareStatus> = s.enumOf<ShareStatus>(ShareStatus);
