import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableClientAuthentication = {
  DirectoryService20150416EnableClientAuthentication: "DirectoryService_20150416.EnableClientAuthentication",
} as const;
export type XAmzTargetEnableClientAuthentication =
  | (typeof XAmzTargetEnableClientAuthentication)[keyof typeof XAmzTargetEnableClientAuthentication]
  | (string & {});

export const xAmzTargetEnableClientAuthenticationSchema: EnumSchema<XAmzTargetEnableClientAuthentication> =
  s.enumOf<XAmzTargetEnableClientAuthentication>(XAmzTargetEnableClientAuthentication);
