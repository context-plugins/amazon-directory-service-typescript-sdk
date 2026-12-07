import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";

export type DescribeUserResult = {
  /** The identifier (ID) of the directory that's associated with the user. */
  directoryId?: string;
  /** The domain name that's associated with the user. */
  realm?: string;
  /** The unique security identifier (SID) of the user. */
  sid?: string;
  /** The name of the user. */
  samAccountName?: string;
  /** The distinguished name of the object. */
  distinguishedName?: string;
  /**
   * The UPN that is an Internet-style login name for a user and is based on the Internet standard
   * RFC 822. The UPN is shorter than the distinguished name and easier to remember.
   */
  userPrincipalName?: string;
  /** The email address of the user. */
  emailAddress?: string;
  /** The first name of the user. */
  givenName?: string;
  /** The last name of the user. */
  surname?: string;
  /** Indicates whether the user account is active. */
  enabled?: boolean;
  /**
   * The attribute values that are returned for the attribute names that are included in the
   * request. Attribute names are case insensitive.
   */
  otherAttributes?: Record<string, AttributeValue>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUserResultSchema: Schema<DescribeUserResult> = s.object<DescribeUserResult>(
  {
    directoryId: s.optional(s.string()),
    realm: s.optional(s.string()),
    sid: s.optional(s.string()),
    samAccountName: s.optional(s.string()),
    distinguishedName: s.optional(s.string()),
    userPrincipalName: s.optional(s.string()),
    emailAddress: s.optional(s.string()),
    givenName: s.optional(s.string()),
    surname: s.optional(s.string()),
    enabled: s.optional(s.boolean()),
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
      userPrincipalName: "UserPrincipalName",
      emailAddress: "EmailAddress",
      givenName: "GivenName",
      surname: "Surname",
      enabled: "Enabled",
      otherAttributes: "OtherAttributes",
    },
  },
  { additionalProperties: s.json() },
);
