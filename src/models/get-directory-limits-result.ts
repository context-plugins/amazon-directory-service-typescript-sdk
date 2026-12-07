import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryLimitsSchema, type DirectoryLimits } from "./directory-limits.js";

export type GetDirectoryLimitsResult = {
  directoryLimits?: DirectoryLimits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getDirectoryLimitsResultSchema: Schema<GetDirectoryLimitsResult> =
  s.object<GetDirectoryLimitsResult>(
    {
      directoryLimits: s.optional(s.lazy(() => directoryLimitsSchema)),
      _keysMap: {
        directoryLimits: "DirectoryLimits",
      },
    },
    { additionalProperties: s.json() },
  );
