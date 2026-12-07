import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type HybridAdministratorAccountUpdate = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that contains
   * the credentials for the AD administrator user, and enables hybrid domain controllers to join
   * the managed AD domain. For example:
   * {"customerAdAdminDomainUsername":"carlos_salazar","customerAdAdminDomainPassword":"ExamplePassword123!"}.
   */
  secretArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hybridAdministratorAccountUpdateSchema: Schema<HybridAdministratorAccountUpdate> =
  s.object<HybridAdministratorAccountUpdate>(
    {
      secretArn: s.string(),
      _keysMap: {
        secretArn: "SecretArn",
      },
    },
    { additionalProperties: s.json() },
  );
