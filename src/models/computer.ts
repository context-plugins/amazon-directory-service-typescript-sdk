import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";

export type Computer = {
  /** The identifier of the computer. */
  computerId?: string;
  /** The computer name. */
  computerName?: string;
  /**
   * An array of Attribute objects containing the LDAP attributes that belong to the computer
   * account.
   */
  computerAttributes?: Attribute[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computerSchema: Schema<Computer> = s.object<Computer>(
  {
    computerId: s.optional(s.string()),
    computerName: s.optional(s.string()),
    computerAttributes: s.optional(s.array(s.lazy(() => attributeSchema))),
    _keysMap: {
      computerId: "ComputerId",
      computerName: "ComputerName",
      computerAttributes: "ComputerAttributes",
    },
  },
  { additionalProperties: s.json() },
);
