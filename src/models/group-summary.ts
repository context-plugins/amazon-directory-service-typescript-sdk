import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupScopeSchema, type GroupScope } from "./group-scope.js";
import { groupTypeSchema, type GroupType } from "./group-type.js";

export type GroupSummary = {
  /** The unique security identifier (SID) of the group. */
  sid: string;
  /** The name of the group. */
  samAccountName: string;
  /** The AD group type. For details, see Active Directory security group type. */
  groupType: GroupType;
  /** The scope of the AD group. For details, see Active Directory security groups. */
  groupScope: GroupScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSummarySchema: Schema<GroupSummary> = s.object<GroupSummary>(
  {
    sid: s.string(),
    samAccountName: s.string(),
    groupType: groupTypeSchema,
    groupScope: groupScopeSchema,
    _keysMap: {
      sid: "SID",
      samAccountName: "SAMAccountName",
      groupType: "GroupType",
      groupScope: "GroupScope",
    },
  },
  { additionalProperties: s.json() },
);
