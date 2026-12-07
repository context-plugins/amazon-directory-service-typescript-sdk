import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupMembershipsAddGroupMemberRequest = {
  /** The name of the group. */
  groupName: string;
  /** The SAMAccountName of the user, group, or computer to add as a group member. */
  memberName: string;
  /**
   * The domain name that's associated with the group member. This parameter is required only when
   * adding a member outside of your Managed Microsoft AD domain to a group inside of your Managed
   * Microsoft AD domain. This parameter defaults to the Managed Microsoft AD domain. This parameter
   * is case insensitive.
   */
  memberRealm?: string;
  /**
   * A unique and case-sensitive identifier that you provide to make sure the idempotency of the
   * request, so multiple identical calls have the same effect as one single call. A client token is
   * valid for 8 hours after the first request that uses it completes. After 8 hours, any request
   * with the same client token is treated as a new request. If the request succeeds, any future
   * uses of that token will be idempotent for another 8 hours. If you submit a request with the
   * same client token but change one of the other parameters within the 8-hour idempotency window,
   * Directory Service Data returns an Confli
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupMembershipsAddGroupMemberRequestSchema: Schema<GroupMembershipsAddGroupMemberRequest> =
  s.object<GroupMembershipsAddGroupMemberRequest>(
    {
      groupName: s.string(),
      memberName: s.string(),
      memberRealm: s.optional(s.string()),
      clientToken: s.optional(s.string()),
      _keysMap: {
        groupName: "GroupName",
        memberName: "MemberName",
        memberRealm: "MemberRealm",
        clientToken: "ClientToken",
      },
    },
    { additionalProperties: s.json() },
  );
