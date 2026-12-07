import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetResetUserPassword = {
  DirectoryService20150416ResetUserPassword: "DirectoryService_20150416.ResetUserPassword",
} as const;
export type XAmzTargetResetUserPassword =
  | (typeof XAmzTargetResetUserPassword)[keyof typeof XAmzTargetResetUserPassword]
  | (string & {});

export const xAmzTargetResetUserPasswordSchema: EnumSchema<XAmzTargetResetUserPassword> =
  s.enumOf<XAmzTargetResetUserPassword>(XAmzTargetResetUserPassword);
