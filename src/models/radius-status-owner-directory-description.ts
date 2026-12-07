import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the RADIUS server. */
export const RadiusStatusOwnerDirectoryDescription = {
  Creating: "Creating",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type RadiusStatusOwnerDirectoryDescription =
  | (typeof RadiusStatusOwnerDirectoryDescription)[keyof typeof RadiusStatusOwnerDirectoryDescription]
  | (string & {});

export const radiusStatusOwnerDirectoryDescriptionSchema: EnumSchema<RadiusStatusOwnerDirectoryDescription> =
  s.enumOf<RadiusStatusOwnerDirectoryDescription>(RadiusStatusOwnerDirectoryDescription);
