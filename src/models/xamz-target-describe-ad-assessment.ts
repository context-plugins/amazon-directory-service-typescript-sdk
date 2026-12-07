import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAdAssessment = {
  DirectoryService20150416DescribeAdAssessment: "DirectoryService_20150416.DescribeADAssessment",
} as const;
export type XAmzTargetDescribeAdAssessment =
  | (typeof XAmzTargetDescribeAdAssessment)[keyof typeof XAmzTargetDescribeAdAssessment]
  | (string & {});

export const xAmzTargetDescribeAdAssessmentSchema: EnumSchema<XAmzTargetDescribeAdAssessment> =
  s.enumOf<XAmzTargetDescribeAdAssessment>(XAmzTargetDescribeAdAssessment);
