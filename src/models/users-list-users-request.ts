import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UsersListUsersRequest = {
  /**
   * The domain name that's associated with the user. This parameter is optional, so you can return
   * users outside of your Managed Microsoft AD domain. When no value is defined, only your Managed
   * Microsoft AD users are returned. This value is case insensitive.
   */
  realm?: string;
  /**
   * An encoded paging token for paginated calls that can be passed back to retrieve the next page.
   */
  nextToken?: string;
  /** The maximum number of results to be returned per request. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersListUsersRequestSchema: Schema<UsersListUsersRequest> = s.object<UsersListUsersRequest>(
  {
    realm: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      realm: "Realm",
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
