import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { userSchema, type User } from "./user.js";

export type SearchUsersResult = {
  /** The identifier (ID) of the directory where the address block is added. */
  directoryId?: string;
  /** The domain that's associated with the user. */
  realm?: string;
  /** The user information that the request returns. */
  users?: User[];
  /**
   * An encoded paging token for paginated calls that can be passed back to retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchUsersResultSchema: Schema<SearchUsersResult> = s.object<SearchUsersResult>(
  {
    directoryId: s.optional(s.string()),
    realm: s.optional(s.string()),
    users: s.optional(s.array(s.lazy(() => userSchema))),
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
