import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the domain controller. */
export const StatusDomainController = {
  Creating: "Creating",
  Active: "Active",
  Impaired: "Impaired",
  Restoring: "Restoring",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Failed: "Failed",
  Updating: "Updating",
} as const;
export type StatusDomainController =
  | (typeof StatusDomainController)[keyof typeof StatusDomainController]
  | (string & {});

export const statusDomainControllerSchema: EnumSchema<StatusDomainController> =
  s.enumOf<StatusDomainController>(StatusDomainController);
