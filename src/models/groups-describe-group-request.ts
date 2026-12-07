import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupsDescribeGroupRequest = {
  /**
   * The domain name that's associated with the group. This parameter is optional, so you can return
   * groups outside of your Managed Microsoft AD domain. When no value is defined, only your Managed
   * Microsoft AD groups are returned. This value is case insensitive.
   */
  realm?: string;
  /** The name of the group. */
  samAccountName: string;
  /**
   * One or more attributes to be returned for the group. For a list of supported attributes, see
   * Directory Service Data Attributes.
   */
  otherAttributes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupsDescribeGroupRequestSchema: Schema<GroupsDescribeGroupRequest> =
  s.object<GroupsDescribeGroupRequest>(
    {
      realm: s.optional(s.string()),
      samAccountName: s.string(),
      otherAttributes: s.optional(s.array(s.string())),
      _keysMap: {
        realm: "Realm",
        samAccountName: "SAMAccountName",
        otherAttributes: "OtherAttributes",
      },
    },
    { additionalProperties: s.json() },
  );
