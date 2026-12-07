import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableRadiusRequest = {
  /** The identifier of the directory for which to disable MFA. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableRadiusRequestSchema: Schema<DisableRadiusRequest> = s.object<DisableRadiusRequest>(
  {
    directoryId: s.string(),
    _keysMap: {
      directoryId: "DirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
