import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAliasRequest = {
  /** The identifier of the directory for which to create the alias. */
  directoryId: string;
  /**
   * The requested alias. The alias must be unique amongst all aliases in Amazon Web Services. This
   * operation throws an EntityAlreadyExistsException error if the alias already exists.
   */
  alias: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAliasRequestSchema: Schema<CreateAliasRequest> = s.object<CreateAliasRequest>(
  {
    directoryId: s.string(),
    alias: s.string(),
    _keysMap: {
      directoryId: "DirectoryId",
      alias: "Alias",
    },
  },
  { additionalProperties: s.json() },
);
