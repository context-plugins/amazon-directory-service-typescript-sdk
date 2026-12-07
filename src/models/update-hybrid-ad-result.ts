import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateHybridAdResult = {
  /** The identifier of the updated hybrid directory. */
  directoryId?: string;
  /**
   * The identifier of the assessment performed to validate the update configuration. This
   * assessment ensures the updated settings are compatible with your environment.
   */
  assessmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateHybridAdResultSchema: Schema<UpdateHybridAdResult> = s.object<UpdateHybridAdResult>(
  {
    directoryId: s.optional(s.string()),
    assessmentId: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      assessmentId: "AssessmentId",
    },
  },
  { additionalProperties: s.json() },
);
