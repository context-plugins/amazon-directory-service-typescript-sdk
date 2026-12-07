import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { groupScopeGroupSchema, type GroupScopeGroup } from "./group-scope-group.js";
import { groupTypeSchema, type GroupType } from "./group-type.js";

export type Group = {
  /** The unique security identifier (SID) of the group. */
  sid?: string;
  /** The name of the group. */
  samAccountName: string;
  /** The distinguished name of the object. */
  distinguishedName?: string;
  /** The AD group type. For details, see Active Directory security group type. */
  groupType?: GroupType;
  /** The scope of the AD group. For details, see Active Directory security groups */
  groupScope?: GroupScopeGroup;
  /** An expression of one or more attributes, data types, and the values of a group. */
  otherAttributes?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const groupSchema: Schema<Group> = s.object<Group>(
  {
    sid: s.optional(s.string()),
    samAccountName: s.string(),
    distinguishedName: s.optional(s.string()),
    groupType: s.optional(s.lazy(() => groupTypeSchema)),
    groupScope: s.optional(s.lazy(() => groupScopeGroupSchema)),
    otherAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      sid: "SID",
      samAccountName: "SAMAccountName",
      distinguishedName: "DistinguishedName",
      groupType: "GroupType",
      groupScope: "GroupScope",
      otherAttributes: "OtherAttributes",
    },
  },
  { additionalProperties: s.json() },
);
