import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsersDescribeUserRequest = {
  /** The name of the user. */
  samAccountName: string;
  /**
   * One or more attribute names to be returned for the user. A key is an attribute name, and the
   * value is a list of maps. For a list of supported attributes, see Directory Service Data
   * Attributes.
   */
  otherAttributes?: string[];
  /**
   * The domain name that's associated with the user. This parameter is optional, so you can return
   * users outside your Managed Microsoft AD domain. When no value is defined, only your Managed
   * Microsoft AD users are returned. This value is case insensitive.
   */
  realm?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersDescribeUserRequestSchema: Schema<UsersDescribeUserRequest> =
  s.object<UsersDescribeUserRequest>(
    {
      samAccountName: s.string(),
      otherAttributes: s.optional(s.array(s.string())),
      realm: s.optional(s.string()),
      _keysMap: {
        samAccountName: "SAMAccountName",
        otherAttributes: "OtherAttributes",
        realm: "Realm",
      },
    },
    { additionalProperties: s.json() },
  );
