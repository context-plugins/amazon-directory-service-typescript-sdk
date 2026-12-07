import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDisableClientAuthenticationRequestSchema,
  type TypeDisableClientAuthenticationRequest,
} from "./type-disable-client-authentication-request.js";

export type DisableClientAuthenticationRequest = {
  /** The identifier of the directory */
  directoryId: string;
  /**
   * The type of client authentication to disable. Currently the only parameter "SmartCard" is
   * supported.
   */
  type: TypeDisableClientAuthenticationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableClientAuthenticationRequestSchema: Schema<DisableClientAuthenticationRequest> =
  s.object<DisableClientAuthenticationRequest>(
    {
      directoryId: s.string(),
      type: typeDisableClientAuthenticationRequestSchema,
      _keysMap: {
        directoryId: "DirectoryId",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
