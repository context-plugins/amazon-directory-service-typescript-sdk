import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotSchema, type Snapshot } from "./snapshot.js";

export type DescribeSnapshotsResult = {
  /**
   * The list of Snapshot objects that were retrieved. It is possible that this list contains less
   * than the number of items specified in the Limit member of the request. This occurs if there are
   * less than the requested number of items left to retrieve, or if the limitations of the
   * operation have been exceeded.
   */
  snapshots?: Snapshot[];
  /**
   * If not null, more results are available. Pass this value in the NextToken member of a
   * subsequent call to DescribeSnapshots.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSnapshotsResultSchema: Schema<DescribeSnapshotsResult> =
  s.object<DescribeSnapshotsResult>(
    {
      snapshots: s.optional(s.array(s.lazy(() => snapshotSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        snapshots: "Snapshots",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
