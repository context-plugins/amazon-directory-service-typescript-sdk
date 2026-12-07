import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSnapshotsRequest = {
  /** The identifier of the directory for which to retrieve snapshot information. */
  directoryId?: string;
  /**
   * A list of identifiers of the snapshots to obtain the information for. If this member is null or
   * empty, all snapshots are returned using the Limit and NextToken members.
   */
  snapshotIds?: string[];
  /**
   * The DescribeSnapshotsResult.NextToken value from a previous call to DescribeSnapshots. Pass
   * null if this is the first call.
   */
  nextToken?: string;
  /** The maximum number of objects to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSnapshotsRequestSchema: Schema<DescribeSnapshotsRequest> =
  s.object<DescribeSnapshotsRequest>(
    {
      directoryId: s.optional(s.string()),
      snapshotIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        snapshotIds: "SnapshotIds",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
