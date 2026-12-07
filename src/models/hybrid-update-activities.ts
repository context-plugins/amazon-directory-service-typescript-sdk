import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hybridUpdateInfoEntrySchema, type HybridUpdateInfoEntry } from "./hybrid-update-info-entry.js";

export type HybridUpdateActivities = {
  /**
   * A list of update activities related to the self-managed instances with SSM in the self-managed
   * instances with SSM hybrid directory configuration.
   */
  selfManagedInstances?: HybridUpdateInfoEntry[];
  /** A list of update activities related to hybrid directory administrator account changes. */
  hybridAdministratorAccount?: HybridUpdateInfoEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hybridUpdateActivitiesSchema: Schema<HybridUpdateActivities> = s.object<HybridUpdateActivities>(
  {
    selfManagedInstances: s.optional(s.array(s.lazy(() => hybridUpdateInfoEntrySchema))),
    hybridAdministratorAccount: s.optional(s.array(s.lazy(() => hybridUpdateInfoEntrySchema))),
    _keysMap: {
      selfManagedInstances: "SelfManagedInstances",
      hybridAdministratorAccount: "HybridAdministratorAccount",
    },
  },
  { additionalProperties: s.json() },
);
