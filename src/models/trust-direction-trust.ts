import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trust relationship direction. */
export const TrustDirectionTrust = {
  OneWayOutgoing: "One-Way: Outgoing",
  OneWayIncoming: "One-Way: Incoming",
  TwoWay: "Two-Way",
} as const;
export type TrustDirectionTrust =
  | (typeof TrustDirectionTrust)[keyof typeof TrustDirectionTrust]
  | (string & {});

export const trustDirectionTrustSchema: EnumSchema<TrustDirectionTrust> =
  s.enumOf<TrustDirectionTrust>(TrustDirectionTrust);
