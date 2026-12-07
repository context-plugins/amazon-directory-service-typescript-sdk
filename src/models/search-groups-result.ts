import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSchema, type Group } from "./group.js";

export type SearchGroupsResult = {
  /** The identifier (ID) of the directory that's associated with the group. */
  directoryId?: string;
  /** The domain that's associated with the group. */
  realm?: string;
  /** The group information that the request returns. */
  groups?: Group[];
  /**
   * An encoded paging token for paginated calls that can be passed back to retrieve the next page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const searchGroupsResultSchema: Schema<SearchGroupsResult> = s.object<SearchGroupsResult>(
  {
    directoryId: s.optional(s.string()),
    realm: s.optional(s.string()),
    groups: s.optional(s.array(s.lazy(() => groupSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      realm: "Realm",
      groups: "Groups",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
