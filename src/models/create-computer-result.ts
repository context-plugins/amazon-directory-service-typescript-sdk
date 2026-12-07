import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computerSchema, type Computer } from "./computer.js";

export type CreateComputerResult = {
  computer?: Computer;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComputerResultSchema: Schema<CreateComputerResult> = s.object<CreateComputerResult>(
  {
    computer: s.optional(s.lazy(() => computerSchema)),
    _keysMap: {
      computer: "Computer",
    },
  },
  { additionalProperties: s.json() },
);
