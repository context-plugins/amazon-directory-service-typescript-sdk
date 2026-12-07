import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableClientAuthentication = {
  DirectoryService20150416DisableClientAuthentication:
    "DirectoryService_20150416.DisableClientAuthentication",
} as const;
export type XAmzTargetDisableClientAuthentication =
  | (typeof XAmzTargetDisableClientAuthentication)[keyof typeof XAmzTargetDisableClientAuthentication]
  | (string & {});

export const xAmzTargetDisableClientAuthenticationSchema: EnumSchema<XAmzTargetDisableClientAuthentication> =
  s.enumOf<XAmzTargetDisableClientAuthentication>(XAmzTargetDisableClientAuthentication);
