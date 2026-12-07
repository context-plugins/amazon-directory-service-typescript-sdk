import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeClientAuthenticationSettings = {
  DirectoryService20150416DescribeClientAuthenticationSettings:
    "DirectoryService_20150416.DescribeClientAuthenticationSettings",
} as const;
export type XAmzTargetDescribeClientAuthenticationSettings =
  | (typeof XAmzTargetDescribeClientAuthenticationSettings)[keyof typeof XAmzTargetDescribeClientAuthenticationSettings]
  | (string & {});

export const xAmzTargetDescribeClientAuthenticationSettingsSchema: EnumSchema<XAmzTargetDescribeClientAuthenticationSettings> =
  s.enumOf<XAmzTargetDescribeClientAuthenticationSettings>(XAmzTargetDescribeClientAuthenticationSettings);
