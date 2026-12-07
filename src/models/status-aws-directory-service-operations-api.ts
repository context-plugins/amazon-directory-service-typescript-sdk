import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the update activity. Valid values include UPDATED, UPDATING, and
 * UPDATE_FAILED.
 */
export const StatusAwsDirectoryServiceOperationsApi = {
  Updated: "Updated",
  Updating: "Updating",
  UpdateFailed: "UpdateFailed",
} as const;
export type StatusAwsDirectoryServiceOperationsApi =
  | (typeof StatusAwsDirectoryServiceOperationsApi)[keyof typeof StatusAwsDirectoryServiceOperationsApi]
  | (string & {});

export const statusAwsDirectoryServiceOperationsApiSchema: EnumSchema<StatusAwsDirectoryServiceOperationsApi> =
  s.enumOf<StatusAwsDirectoryServiceOperationsApi>(StatusAwsDirectoryServiceOperationsApi);
