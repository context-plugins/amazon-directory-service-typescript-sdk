import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The AD group type. For details, see Active Directory security group type. */
export const GroupType = {
  Distribution: "Distribution",
  Security: "Security",
} as const;
export type GroupType = (typeof GroupType)[keyof typeof GroupType] | (string & {});

export const groupTypeSchema: EnumSchema<GroupType> = s.enumOf<GroupType>(GroupType);
