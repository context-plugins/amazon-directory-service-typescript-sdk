import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the RADIUS MFA server connection. */
export const RadiusStatus = {
  Creating: "Creating",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type RadiusStatus = (typeof RadiusStatus)[keyof typeof RadiusStatus] | (string & {});

export const radiusStatusSchema: EnumSchema<RadiusStatus> = s.enumOf<RadiusStatus>(RadiusStatus);
