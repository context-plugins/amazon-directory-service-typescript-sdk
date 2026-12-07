import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateHybridAdRequest = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that contains
   * the credentials for the service account used to join hybrid domain controllers to your
   * self-managed AD domain. This secret is used once and not stored. The secret must contain
   * key-value pairs with keys matching customerAdAdminDomainUsername and
   * customerAdAdminDomainPassword. For example:
   * {"customerAdAdminDomainUsername":"carlos_salazar","customerAdAdminDomainPassword":"ExamplePassword123!"}.
   */
  secretArn: string;
  /**
   * The unique identifier of the successful directory assessment that validates your self-managed
   * AD environment. You must have a successful directory assessment before you create a hybrid
   * directory.
   */
  assessmentId: string;
  /**
   * The tags to be assigned to the directory. Each tag consists of a key and value pair. You can
   * specify multiple tags as a list.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHybridAdRequestSchema: Schema<CreateHybridAdRequest> = s.object<CreateHybridAdRequest>(
  {
    secretArn: s.string(),
    assessmentId: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    _keysMap: {
      secretArn: "SecretArn",
      assessmentId: "AssessmentId",
      tags: "Tags",
    },
  },
  { additionalProperties: s.json() },
);
