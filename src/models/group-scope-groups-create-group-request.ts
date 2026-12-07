import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scope of the AD group. For details, see Active Directory security group scope. */
export const GroupScopeGroupsCreateGroupRequest = {
  DomainLocal: "DomainLocal",
  Global: "Global",
  Universal: "Universal",
  BuiltinLocal: "BuiltinLocal",
} as const;
export type GroupScopeGroupsCreateGroupRequest =
  | (typeof GroupScopeGroupsCreateGroupRequest)[keyof typeof GroupScopeGroupsCreateGroupRequest]
  | (string & {});

export const groupScopeGroupsCreateGroupRequestSchema: EnumSchema<GroupScopeGroupsCreateGroupRequest> =
  s.enumOf<GroupScopeGroupsCreateGroupRequest>(GroupScopeGroupsCreateGroupRequest);
