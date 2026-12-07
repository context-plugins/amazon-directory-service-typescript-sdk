import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GroupsSearchGroupsRequest = {
  /**
   * The attribute value that you want to search for. Wildcard (*) searches aren't supported. For a
   * list of supported attributes, see Directory Service Data Attributes.
   */
  searchString: string;
  /**
   * One or more data attributes that are used to search for a group. For a list of supported
   * attributes, see Directory Service Data Attributes.
   */
  searchAttributes: string[];
  /**
   * The domain name that's associated with the group. This parameter is optional, so you can return
   * groups outside of your Managed Microsoft AD domain. When no value is defined, only your Managed
   * Microsoft AD groups are returned. This value is case insensitive.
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

export const groupsSearchGroupsRequestSchema: Schema<GroupsSearchGroupsRequest> =
  s.object<GroupsSearchGroupsRequest>(
    {
      searchString: s.string(),
      searchAttributes: s.array(s.string()),
      realm: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        searchString: "SearchString",
        searchAttributes: "SearchAttributes",
        realm: "Realm",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
