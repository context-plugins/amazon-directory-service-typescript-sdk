import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSettings = {
  DirectoryService20150416DescribeSettings: "DirectoryService_20150416.DescribeSettings",
} as const;
export type XAmzTargetDescribeSettings =
  | (typeof XAmzTargetDescribeSettings)[keyof typeof XAmzTargetDescribeSettings]
  | (string & {});

export const xAmzTargetDescribeSettingsSchema: EnumSchema<XAmzTargetDescribeSettings> =
  s.enumOf<XAmzTargetDescribeSettings>(XAmzTargetDescribeSettings);
