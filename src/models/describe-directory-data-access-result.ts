import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataAccessStatusSchema, type DataAccessStatus } from "./data-access-status.js";

export type DescribeDirectoryDataAccessResult = {
  /** The current status of data access through the Directory Service Data API. */
  dataAccessStatus?: DataAccessStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDirectoryDataAccessResultSchema: Schema<DescribeDirectoryDataAccessResult> =
  s.object<DescribeDirectoryDataAccessResult>(
    {
      dataAccessStatus: s.optional(s.lazy(() => dataAccessStatusSchema)),
      _keysMap: {
        dataAccessStatus: "DataAccessStatus",
      },
    },
    { additionalProperties: s.json() },
  );
