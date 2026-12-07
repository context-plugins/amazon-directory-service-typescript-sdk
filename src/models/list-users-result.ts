import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSummarySchema, type UserSummary } from "./user-summary.js";

export type ListUsersResult = {
  /** The identifier (ID) of the directory that's associated with the user. */
  directoryId?: string;
  /** The domain that's associated with the user. */
  realm?: string;
  /** The user information that the request returns. */
  users?: UserSummary[];
  /**
   * An encoded paging token for paginated calls that can be passed back to retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listUsersResultSchema: Schema<ListUsersResult> = s.object<ListUsersResult>(
  {
    directoryId: s.optional(s.string()),
    realm: s.optional(s.string()),
    users: s.optional(s.array(s.lazy(() => userSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      realm: "Realm",
      users: "Users",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
