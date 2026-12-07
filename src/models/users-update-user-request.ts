import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeValueSchema, type AttributeValue } from "./attribute-value.js";
import {
  updateTypeAwsDirectoryServiceGroupsApiSchema,
  type UpdateTypeAwsDirectoryServiceGroupsApi,
} from "./update-type-aws-directory-service-groups-api.js";

export type UsersUpdateUserRequest = {
  /** The name of the user. */
  samAccountName: string;
  /** The email address of the user. */
  emailAddress?: string;
  /** The first name of the user. */
  givenName?: string;
  /** The last name of the user. */
  surname?: string;
  /**
   * An expression that defines one or more attribute names with the data type and value of each
   * attribute. A key is an attribute name, and the value is a list of maps. For a list of supported
   * attributes, see Directory Service Data Attributes. Attribute names are case insensitive.
   */
  otherAttributes?: Record<string, AttributeValue>;
  /**
   * The type of update to be performed. If no value exists for the attribute, use ADD. Otherwise,
   * use REPLACE to change an attribute value or REMOVE to clear the attribute value.
   */
  updateType?: UpdateTypeAwsDirectoryServiceGroupsApi;
  /**
   * A unique and case-sensitive identifier that you provide to make sure the idempotency of the
   * request, so multiple identical calls have the same effect as one single call. A client token is
   * valid for 8 hours after the first request that uses it completes. After 8 hours, any request
   * with the same client token is treated as a new request. If the request succeeds, any future
   * uses of that token will be idempotent for another 8 hours. If you submit a request with the
   * same client token but change one of the other parameters within the 8-hour idempotency window,
   * Directory Service Data returns an Confli
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usersUpdateUserRequestSchema: Schema<UsersUpdateUserRequest> = s.object<UsersUpdateUserRequest>(
  {
    samAccountName: s.string(),
    emailAddress: s.optional(s.string()),
    givenName: s.optional(s.string()),
    surname: s.optional(s.string()),
    otherAttributes: s.optional(
      s.record(
        s.string(),
        s.lazy(() => attributeValueSchema),
      ),
    ),
    updateType: s.optional(s.lazy(() => updateTypeAwsDirectoryServiceGroupsApiSchema)),
    clientToken: s.optional(s.string()),
    _keysMap: {
      samAccountName: "SAMAccountName",
      emailAddress: "EmailAddress",
      givenName: "GivenName",
      surname: "Surname",
      otherAttributes: "OtherAttributes",
      updateType: "UpdateType",
      clientToken: "ClientToken",
    },
  },
  { additionalProperties: s.json() },
);
