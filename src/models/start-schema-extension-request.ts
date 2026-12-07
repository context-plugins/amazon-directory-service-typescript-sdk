import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSchemaExtensionRequest = {
  /** The identifier of the directory for which the schema extension will be applied to. */
  directoryId: string;
  /** If true, creates a snapshot of the directory before applying the schema extension. */
  createSnapshotBeforeSchemaExtension: boolean;
  /**
   * The LDIF file represented as a string. To construct the LdifContent string, precede each line
   * as it would be formatted in an ldif file with \n. See the example request below for more
   * details. The file size can be no larger than 1MB.
   */
  ldifContent: string;
  /** A description of the schema extension. */
  description: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSchemaExtensionRequestSchema: Schema<StartSchemaExtensionRequest> =
  s.object<StartSchemaExtensionRequest>(
    {
      directoryId: s.string(),
      createSnapshotBeforeSchemaExtension: s.boolean(),
      ldifContent: s.string(),
      description: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        createSnapshotBeforeSchemaExtension: "CreateSnapshotBeforeSchemaExtension",
        ldifContent: "LdifContent",
        description: "Description",
      },
    },
    { additionalProperties: s.json() },
  );
