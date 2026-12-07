import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentConfigurationSchema, type AssessmentConfiguration } from "./assessment-configuration.js";

export type StartAdAssessmentRequest = {
  assessmentConfiguration?: AssessmentConfiguration;
  /**
   * The identifier of the directory for which to perform the assessment. This should be an existing
   * directory. If the assessment is not for an existing directory, this parameter should be
   * omitted.
   */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startAdAssessmentRequestSchema: Schema<StartAdAssessmentRequest> =
  s.object<StartAdAssessmentRequest>(
    {
      assessmentConfiguration: s.optional(s.lazy(() => assessmentConfigurationSchema)),
      directoryId: s.optional(s.string()),
      _keysMap: {
        assessmentConfiguration: "AssessmentConfiguration",
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
