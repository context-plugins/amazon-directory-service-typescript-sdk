import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLogSubscriptionsRequest = {
  /**
   * If a DirectoryID is provided, lists only the log subscription associated with that directory.
   * If no DirectoryId is provided, lists all log subscriptions associated with your Amazon Web
   * Services account. If there are no log subscriptions for the Amazon Web Services account or the
   * directory, an empty list will be returned.
   */
  directoryId?: string;
  /** The token for the next set of items to return. */
  nextToken?: string;
  /** The maximum number of items returned. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogSubscriptionsRequestSchema: Schema<ListLogSubscriptionsRequest> =
  s.object<ListLogSubscriptionsRequest>(
    {
      directoryId: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
