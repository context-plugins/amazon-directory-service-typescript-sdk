import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateNumberOfDomainControllersRequest = {
  /** Identifier of the directory to which the domain controllers will be added or removed. */
  directoryId: string;
  /** The number of domain controllers desired in the directory. */
  desiredNumber: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateNumberOfDomainControllersRequestSchema: Schema<UpdateNumberOfDomainControllersRequest> =
  s.object<UpdateNumberOfDomainControllersRequest>(
    {
      directoryId: s.string(),
      desiredNumber: s.int(),
      _keysMap: {
        directoryId: "DirectoryId",
        desiredNumber: "DesiredNumber",
      },
    },
    { additionalProperties: s.json() },
  );
