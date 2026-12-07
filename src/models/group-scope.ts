import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the AD group. For details, see Active Directory security groups. */
export const GroupScope = {
  DomainLocal: "DomainLocal",
  Global: "Global",
  Universal: "Universal",
  BuiltinLocal: "BuiltinLocal",
} as const;
export type GroupScope = (typeof GroupScope)[keyof typeof GroupScope] | (string & {});

export const groupScopeSchema: EnumSchema<GroupScope> = s.enumOf<GroupScope>(GroupScope);
