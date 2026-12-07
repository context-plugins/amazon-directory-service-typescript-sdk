import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The directory type. */
export const TypeDirectoryDescription = {
  SimpleAd: "SimpleAD",
  AdConnector: "ADConnector",
  MicrosoftAd: "MicrosoftAD",
  SharedMicrosoftAd: "SharedMicrosoftAD",
} as const;
export type TypeDirectoryDescription =
  | (typeof TypeDirectoryDescription)[keyof typeof TypeDirectoryDescription]
  | (string & {});

export const typeDirectoryDescriptionSchema: EnumSchema<TypeDirectoryDescription> =
  s.enumOf<TypeDirectoryDescription>(TypeDirectoryDescription);
