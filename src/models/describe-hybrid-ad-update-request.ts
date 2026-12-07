import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateTypeAwsDirectoryServiceOperationsApiSchema,
  type UpdateTypeAwsDirectoryServiceOperationsApi,
} from "./update-type-aws-directory-service-operations-api.js";

export type DescribeHybridAdUpdateRequest = {
  /** The identifier of the hybrid directory for which to retrieve update information. */
  directoryId: string;
  /**
   * The type of update activities to retrieve. Valid values include SelfManagedInstances and
   * HybridAdministratorAccount.
   */
  updateType?: UpdateTypeAwsDirectoryServiceOperationsApi;
  /**
   * The pagination token from a previous request to DescribeHybridADUpdate. Pass null if this is
   * the first request.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeHybridAdUpdateRequestSchema: Schema<DescribeHybridAdUpdateRequest> =
  s.object<DescribeHybridAdUpdateRequest>(
    {
      directoryId: s.string(),
      updateType: s.optional(s.lazy(() => updateTypeAwsDirectoryServiceOperationsApiSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
        updateType: "UpdateType",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
