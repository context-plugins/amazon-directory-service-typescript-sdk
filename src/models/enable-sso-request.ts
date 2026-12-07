import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableSsoRequest = {
  /** The identifier of the directory for which to enable single-sign on. */
  directoryId: string;
  /**
   * The username of an alternate account to use to enable single-sign on. This is only used for AD
   * Connector directories. This account must have privileges to add a service principal name. If
   * the AD Connector service account does not have privileges to add a service principal name, you
   * can specify an alternate account with the UserName and Password parameters. These credentials
   * are only used to enable single sign-on and are not stored by the service. The AD Connector
   * service account is not changed.
   */
  userName?: string;
  /**
   * The password of an alternate account to use to enable single-sign on. This is only used for AD
   * Connector directories. For more information, see the UserName parameter.
   */
  password?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableSsoRequestSchema: Schema<EnableSsoRequest> = s.object<EnableSsoRequest>(
  {
    directoryId: s.string(),
    userName: s.optional(s.string()),
    password: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      userName: "UserName",
      password: "Password",
    },
  },
  { additionalProperties: s.json() },
);
