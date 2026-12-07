import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentValidationSchema, type AssessmentValidation } from "./assessment-validation.js";

export type AssessmentReport = {
  /** The IP address of the domain controller that was tested during the assessment. */
  domainControllerIp?: string;
  /**
   * A list of validation results for different test categories performed against this domain
   * controller.
   */
  validations?: AssessmentValidation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentReportSchema: Schema<AssessmentReport> = s.object<AssessmentReport>(
  {
    domainControllerIp: s.optional(s.string()),
    validations: s.optional(s.array(s.lazy(() => assessmentValidationSchema))),
    _keysMap: {
      domainControllerIp: "DomainControllerIp",
      validations: "Validations",
    },
  },
  { additionalProperties: s.json() },
);
