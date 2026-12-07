import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipRouteInfoSchema, type IpRouteInfo } from "./ip-route-info.js";

export type ListIpRoutesResult = {
  /** A list of IpRoutes. */
  ipRoutesInfo?: IpRouteInfo[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent call to ListIpRoutes to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIpRoutesResultSchema: Schema<ListIpRoutesResult> = s.object<ListIpRoutesResult>(
  {
    ipRoutesInfo: s.optional(s.array(s.lazy(() => ipRouteInfoSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      ipRoutesInfo: "IpRoutesInfo",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
