import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateUserResult = {
  /** The identifier (ID) of the directory where the address block is added. */
  directoryId?: string;
  /** The unique security identifier (SID) of the user. */
  sid?: string;
  /** The name of the user. */
  samAccountName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createUserResultSchema: Schema<CreateUserResult> = s.object<CreateUserResult>(
  {
    directoryId: s.optional(s.string()),
    sid: s.optional(s.string()),
    samAccountName: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      sid: "SID",
      samAccountName: "SAMAccountName",
    },
  },
  { additionalProperties: s.json() },
);
