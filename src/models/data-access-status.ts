import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of data access through the Directory Service Data API. */
export const DataAccessStatus = {
  Disabled: "Disabled",
  Disabling: "Disabling",
  Enabled: "Enabled",
  Enabling: "Enabling",
  Failed: "Failed",
} as const;
export type DataAccessStatus = (typeof DataAccessStatus)[keyof typeof DataAccessStatus] | (string & {});

export const dataAccessStatusSchema: EnumSchema<DataAccessStatus> =
  s.enumOf<DataAccessStatus>(DataAccessStatus);
