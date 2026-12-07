import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hybridAdministratorAccountUpdateSchema,
  type HybridAdministratorAccountUpdate,
} from "./hybrid-administrator-account-update.js";
import {
  hybridCustomerInstancesSettingsSchema,
  type HybridCustomerInstancesSettings,
} from "./hybrid-customer-instances-settings.js";

export type UpdateHybridAdRequest = {
  /** The identifier of the hybrid directory to update. */
  directoryId: string;
  hybridAdministratorAccountUpdate?: HybridAdministratorAccountUpdate;
  selfManagedInstancesSettings?: HybridCustomerInstancesSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateHybridAdRequestSchema: Schema<UpdateHybridAdRequest> = s.object<UpdateHybridAdRequest>(
  {
    directoryId: s.string(),
    hybridAdministratorAccountUpdate: s.optional(s.lazy(() => hybridAdministratorAccountUpdateSchema)),
    selfManagedInstancesSettings: s.optional(s.lazy(() => hybridCustomerInstancesSettingsSchema)),
    _keysMap: {
      directoryId: "DirectoryId",
      hybridAdministratorAccountUpdate: "HybridAdministratorAccountUpdate",
      selfManagedInstancesSettings: "SelfManagedInstancesSettings",
    },
  },
  { additionalProperties: s.json() },
);
