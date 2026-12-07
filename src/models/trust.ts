import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selectiveAuthTrustSchema, type SelectiveAuthTrust } from "./selective-auth-trust.js";
import { trustDirectionTrustSchema, type TrustDirectionTrust } from "./trust-direction-trust.js";
import { trustStateSchema, type TrustState } from "./trust-state.js";
import { trustTypeSchema, type TrustType } from "./trust-type.js";

export type Trust = {
  /** The Directory ID of the Amazon Web Services directory involved in the trust relationship. */
  directoryId?: string;
  /** The unique ID of the trust relationship. */
  trustId?: string;
  /**
   * The Fully Qualified Domain Name (FQDN) of the external domain involved in the trust
   * relationship.
   */
  remoteDomainName?: string;
  /** The trust relationship type. Forest is the default. */
  trustType?: TrustType;
  /** The trust relationship direction. */
  trustDirection?: TrustDirectionTrust;
  /** The trust relationship state. */
  trustState?: TrustState;
  /** The date and time that the trust relationship was created. */
  createdDateTime?: Date;
  /** The date and time that the trust relationship was last updated. */
  lastUpdatedDateTime?: Date;
  /** The date and time that the TrustState was last updated. */
  stateLastUpdatedDateTime?: Date;
  /** The reason for the TrustState. */
  trustStateReason?: string;
  /** Current state of selective authentication for the trust. */
  selectiveAuth?: SelectiveAuthTrust;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trustSchema: Schema<Trust> = s.object<Trust>(
  {
    directoryId: s.optional(s.string()),
    trustId: s.optional(s.string()),
    remoteDomainName: s.optional(s.string()),
    trustType: s.optional(s.lazy(() => trustTypeSchema)),
    trustDirection: s.optional(s.lazy(() => trustDirectionTrustSchema)),
    trustState: s.optional(s.lazy(() => trustStateSchema)),
    createdDateTime: s.optional(s.dateTime()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    stateLastUpdatedDateTime: s.optional(s.dateTime()),
    trustStateReason: s.optional(s.string()),
    selectiveAuth: s.optional(s.lazy(() => selectiveAuthTrustSchema)),
    _keysMap: {
      directoryId: "DirectoryId",
      trustId: "TrustId",
      remoteDomainName: "RemoteDomainName",
      trustType: "TrustType",
      trustDirection: "TrustDirection",
      trustState: "TrustState",
      createdDateTime: "CreatedDateTime",
      lastUpdatedDateTime: "LastUpdatedDateTime",
      stateLastUpdatedDateTime: "StateLastUpdatedDateTime",
      trustStateReason: "TrustStateReason",
      selectiveAuth: "SelectiveAuth",
    },
  },
  { additionalProperties: s.json() },
);
