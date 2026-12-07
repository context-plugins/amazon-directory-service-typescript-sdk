import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import { groupScopeSchema, type GroupScope } from "./group-scope.js";
import { groupTypeSchema, type GroupType } from "./group-type.js";

export type DescribeGroupResult = {
  /** The identifier (ID) of the directory that's associated with the group. */
  directoryId?: string;
  /** The domain name that's associated with the group. */
  realm?: string;
  /** The unique security identifier (SID) of the group. */
  sid?: string;
  /** The name of the group. */
  samAccountName?: string;
  /** The distinguished name of the object. */
  distinguishedName?: string;
  /** The AD group type. For details, see Active Directory security group type. */
  groupType?: GroupType;
  /** The scope of the AD group. For details, see Active Directory security groups. */
  groupScope?: GroupScope;
  /**
   * The attribute values that are returned for the attribute names that are included in the
   * request.
   */
  otherAttributes?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGroupResultSchema: Schema<DescribeGroupResult> = s.object<DescribeGroupResult>(
  {
    directoryId: s.optional(s.string()),
    realm: s.optional(s.string()),
    sid: s.optional(s.string()),
    samAccountName: s.optional(s.string()),
    distinguishedName: s.optional(s.string()),
    groupType: s.optional(s.lazy(() => groupTypeSchema)),
    groupScope: s.optional(s.lazy(() => groupScopeSchema)),
    otherAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    _keysMap: {
      directoryId: "DirectoryId",
      realm: "Realm",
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
