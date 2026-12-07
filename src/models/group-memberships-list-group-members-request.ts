import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupMembershipsListGroupMembersRequest = {
  /**
   * The domain name that's associated with the group. This parameter is optional, so you can return
   * members from a group outside of your Managed Microsoft AD domain. When no value is defined,
   * only members of your Managed Microsoft AD groups are returned. This value is case insensitive.
   */
  realm?: string;
  /**
   * The domain name that's associated with the group member. This parameter defaults to the Managed
   * Microsoft AD domain. This parameter is optional and case insensitive.
   */
  memberRealm?: string;
  /** The name of the group. */
  samAccountName: string;
  /**
   * An encoded paging token for paginated calls that can be passed back to retrieve the next page.
   */
  nextToken?: string;
  /** The maximum number of results to be returned per request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembershipsListGroupMembersRequestSchema: Schema<GroupMembershipsListGroupMembersRequest> =
  s.object<GroupMembershipsListGroupMembersRequest>(
    {
      realm: s.optional(s.string()),
      memberRealm: s.optional(s.string()),
      samAccountName: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        realm: "Realm",
        memberRealm: "MemberRealm",
        samAccountName: "SAMAccountName",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
