import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The replication scope of the conditional forwarder. The only allowed value is Domain, which will
 * replicate the conditional forwarder to all of the domain controllers for your Amazon Web Services
 * directory.
 */
export const ReplicationScope = {
  Domain: "Domain",
} as const;
export type ReplicationScope = (typeof ReplicationScope)[keyof typeof ReplicationScope] | (string & {});

export const replicationScopeSchema: EnumSchema<ReplicationScope> =
  s.enumOf<ReplicationScope>(ReplicationScope);
