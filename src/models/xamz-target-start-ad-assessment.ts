import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartAdAssessment = {
  DirectoryService20150416StartAdAssessment: "DirectoryService_20150416.StartADAssessment",
} as const;
export type XAmzTargetStartAdAssessment =
  | (typeof XAmzTargetStartAdAssessment)[keyof typeof XAmzTargetStartAdAssessment]
  | (string & {});

export const xAmzTargetStartAdAssessmentSchema: EnumSchema<XAmzTargetStartAdAssessment> =
  s.enumOf<XAmzTargetStartAdAssessment>(XAmzTargetStartAdAssessment);
