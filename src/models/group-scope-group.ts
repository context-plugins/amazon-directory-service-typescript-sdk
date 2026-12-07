import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the AD group. For details, see Active Directory security groups */
export const GroupScopeGroup = {
  DomainLocal: "DomainLocal",
  Global: "Global",
  Universal: "Universal",
  BuiltinLocal: "BuiltinLocal",
} as const;
export type GroupScopeGroup = (typeof GroupScopeGroup)[keyof typeof GroupScopeGroup] | (string & {});

export const groupScopeGroupSchema: EnumSchema<GroupScopeGroup> = s.enumOf<GroupScopeGroup>(GroupScopeGroup);
