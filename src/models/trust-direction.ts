import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The direction of the trust relationship. */
export const TrustDirection = {
  OneWayOutgoing: "One-Way: Outgoing",
  OneWayIncoming: "One-Way: Incoming",
  TwoWay: "Two-Way",
} as const;
export type TrustDirection = (typeof TrustDirection)[keyof typeof TrustDirection] | (string & {});

export const trustDirectionSchema: EnumSchema<TrustDirection> = s.enumOf<TrustDirection>(TrustDirection);
