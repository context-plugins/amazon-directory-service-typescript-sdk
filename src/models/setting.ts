import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Setting = {
  /** The name of the directory setting. For example: TLS_1_0 */
  name: string;
  /**
   * The value of the directory setting for which to retrieve information. For example, for TLS_1_0,
   * the valid values are: Enable and Disable.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settingSchema: Schema<Setting> = s.object<Setting>(
  {
    name: s.string(),
    value: s.string(),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
