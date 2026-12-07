import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberSchema, type Member } from "./member.js";

export type ListGroupMembersResult = {
  /** Identifier (ID) of the directory associated with the group. */
  directoryId?: string;
  /** The domain name that's associated with the group. */
  realm?: string;
  /** The domain name that's associated with the member. */
  memberRealm?: string;
  /** The member information that the request returns. */
  members?: Member[];
  /**
   * An encoded paging token for paginated calls that can be passed back to retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupMembersResultSchema: Schema<ListGroupMembersResult> = s.object<ListGroupMembersResult>(
  {
    directoryId: s.optional(s.string()),
    realm: s.optional(s.string()),
    memberRealm: s.optional(s.string()),
    members: s.optional(s.array(s.lazy(() => memberSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      realm: "Realm",
      memberRealm: "MemberRealm",
      members: "Members",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
