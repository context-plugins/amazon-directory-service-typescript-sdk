import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of update activities to retrieve. Valid values include SelfManagedInstances and
 * HybridAdministratorAccount.
 */
export const UpdateTypeAwsDirectoryServiceOperationsApi = {
  SelfManagedInstances: "SelfManagedInstances",
  HybridAdministratorAccount: "HybridAdministratorAccount",
} as const;
export type UpdateTypeAwsDirectoryServiceOperationsApi =
  | (typeof UpdateTypeAwsDirectoryServiceOperationsApi)[keyof typeof UpdateTypeAwsDirectoryServiceOperationsApi]
  | (string & {});

export const updateTypeAwsDirectoryServiceOperationsApiSchema: EnumSchema<UpdateTypeAwsDirectoryServiceOperationsApi> =
  s.enumOf<UpdateTypeAwsDirectoryServiceOperationsApi>(UpdateTypeAwsDirectoryServiceOperationsApi);
