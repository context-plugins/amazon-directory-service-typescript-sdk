import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { domainControllerSchema, type DomainController } from "./domain-controller.js";

export type DescribeDomainControllersResult = {
  /** List of the DomainController objects that were retrieved. */
  domainControllers?: DomainController[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent call to DescribeDomainControllers retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainControllersResultSchema: Schema<DescribeDomainControllersResult> =
  s.object<DescribeDomainControllersResult>(
    {
      domainControllers: s.optional(s.array(s.lazy(() => domainControllerSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        domainControllers: "DomainControllers",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
