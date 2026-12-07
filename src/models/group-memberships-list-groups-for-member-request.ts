import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupMembershipsListGroupsForMemberRequest = {
  /**
   * The domain name that's associated with the group. This parameter is optional, so you can return
   * groups outside of your Managed Microsoft AD domain. When no value is defined, only your Managed
   * Microsoft AD groups are returned. This value is case insensitive and defaults to your Managed
   * Microsoft AD domain.
   */
  realm?: string;
  /**
   * The domain name that's associated with the group member. This parameter is optional, so you can
   * limit your results to the group members in a specific domain. This parameter is case
   * insensitive and defaults to Realm
   */
  memberRealm?: string;
  /** The SAMAccountName of the user, group, or computer that's a member of the group. */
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

export const groupMembershipsListGroupsForMemberRequestSchema: Schema<GroupMembershipsListGroupsForMemberRequest> =
  s.object<GroupMembershipsListGroupsForMemberRequest>(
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
