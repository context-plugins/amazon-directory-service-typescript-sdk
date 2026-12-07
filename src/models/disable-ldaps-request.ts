import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableLdapsRequest = {
  /** The identifier of the directory. */
  directoryId: string;
  /**
   * The type of LDAP security to enable. Currently only the value Client is supported.
   *
   * @default "Client"
   */
  type?: "Client";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableLdapsRequestSchema: Schema<DisableLdapsRequest> = s.object<DisableLdapsRequest>(
  {
    directoryId: s.string(),
    type: s.defaulted(s.literal("Client"), "Client"),
    _keysMap: {
      directoryId: "DirectoryId",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
