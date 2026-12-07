import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAdAssessments = {
  DirectoryService20150416ListAdAssessments: "DirectoryService_20150416.ListADAssessments",
} as const;
export type XAmzTargetListAdAssessments =
  | (typeof XAmzTargetListAdAssessments)[keyof typeof XAmzTargetListAdAssessments]
  | (string & {});

export const xAmzTargetListAdAssessmentsSchema: EnumSchema<XAmzTargetListAdAssessments> =
  s.enumOf<XAmzTargetListAdAssessments>(XAmzTargetListAdAssessments);
