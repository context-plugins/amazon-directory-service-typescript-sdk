import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the certificate. */
export const State = {
  Registering: "Registering",
  Registered: "Registered",
  RegisterFailed: "RegisterFailed",
  Deregistering: "Deregistering",
  Deregistered: "Deregistered",
  DeregisterFailed: "DeregisterFailed",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
