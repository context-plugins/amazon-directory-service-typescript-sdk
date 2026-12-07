import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAliasResult = {
  /** The identifier of the directory. */
  directoryId?: string;
  /** The alias for the directory. */
  alias?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAliasResultSchema: Schema<CreateAliasResult> = s.object<CreateAliasResult>(
  {
    directoryId: s.optional(s.string()),
    alias: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      alias: "Alias",
    },
  },
  { additionalProperties: s.json() },
);
