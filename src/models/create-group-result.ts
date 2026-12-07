import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGroupResult = {
  /** The identifier (ID) of the directory that's associated with the group. */
  directoryId?: string;
  /** The name of the group. */
  samAccountName?: string;
  /** The unique security identifier (SID) of the group. */
  sid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGroupResultSchema: Schema<CreateGroupResult> = s.object<CreateGroupResult>(
  {
    directoryId: s.optional(s.string()),
    samAccountName: s.optional(s.string()),
    sid: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      samAccountName: "SAMAccountName",
      sid: "SID",
    },
  },
  { additionalProperties: s.json() },
);
