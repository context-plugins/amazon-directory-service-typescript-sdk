import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type CreateComputerRequest = {
  /** The identifier of the directory in which to create the computer account. */
  directoryId: string;
  /** The name of the computer account. */
  computerName: string;
  /**
   * A one-time password that is used to join the computer to the directory. You should generate a
   * random, strong password to use for this parameter.
   */
  password: string;
  /**
   * The fully-qualified distinguished name of the organizational unit to place the computer account
   * in.
   */
  organizationalUnitDistinguishedName?: string;
  /**
   * An array of Attribute objects that contain any LDAP attributes to apply to the computer
   * account.
   */
  computerAttributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComputerRequestSchema: Schema<CreateComputerRequest> = s.object<CreateComputerRequest>(
  {
    directoryId: s.string(),
    computerName: s.string(),
    password: s.string(),
    organizationalUnitDistinguishedName: s.optional(s.string()),
    computerAttributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    _keysMap: {
      directoryId: "DirectoryId",
      computerName: "ComputerName",
      password: "Password",
      organizationalUnitDistinguishedName: "OrganizationalUnitDistinguishedName",
      computerAttributes: "ComputerAttributes",
    },
  },
  { additionalProperties: s.json() },
);
