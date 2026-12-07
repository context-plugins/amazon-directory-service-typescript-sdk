import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResetUserPasswordRequest = {
  /** Identifier of the Managed Microsoft AD or Simple AD directory in which the user resides. */
  directoryId: string;
  /** The user name of the user whose password will be reset. */
  userName: string;
  /** The new password that will be reset. */
  newPassword: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resetUserPasswordRequestSchema: Schema<ResetUserPasswordRequest> =
  s.object<ResetUserPasswordRequest>(
    {
      directoryId: s.string(),
      userName: s.string(),
      newPassword: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        userName: "UserName",
        newPassword: "NewPassword",
      },
    },
    { additionalProperties: s.json() },
  );
