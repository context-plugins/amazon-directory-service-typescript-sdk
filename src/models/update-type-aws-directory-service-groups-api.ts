import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of update to be performed. If no value exists for the attribute, use ADD. Otherwise, use
 * REPLACE to change an attribute value or REMOVE to clear the attribute value.
 */
export const UpdateTypeAwsDirectoryServiceGroupsApi = {
  Add: "ADD",
  Replace: "REPLACE",
  Remove: "REMOVE",
} as const;
export type UpdateTypeAwsDirectoryServiceGroupsApi =
  | (typeof UpdateTypeAwsDirectoryServiceGroupsApi)[keyof typeof UpdateTypeAwsDirectoryServiceGroupsApi]
  | (string & {});

export const updateTypeAwsDirectoryServiceGroupsApiSchema: EnumSchema<UpdateTypeAwsDirectoryServiceGroupsApi> =
  s.enumOf<UpdateTypeAwsDirectoryServiceGroupsApi>(UpdateTypeAwsDirectoryServiceGroupsApi);
