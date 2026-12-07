import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssessmentSummary = {
  /** The unique identifier of the directory assessment. */
  assessmentId?: string;
  /** The identifier of the directory associated with this assessment. */
  directoryId?: string;
  /** The fully qualified domain name (FQDN) of the Active Directory domain being assessed. */
  dnsName?: string;
  /** The date and time when the assessment was initiated. */
  startTime?: Date;
  /** The date and time when the assessment status was last updated. */
  lastUpdateDateTime?: Date;
  /**
   * The current status of the assessment. Valid values include SUCCESS, FAILED, PENDING, and
   * IN_PROGRESS.
   */
  status?: string;
  /**
   * The IP addresses of the DNS servers or domain controllers in your self-managed AD environment.
   */
  customerDnsIps?: string[];
  /** The type of assessment report generated. Valid values include CUSTOMER and SYSTEM. */
  reportType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentSummarySchema: Schema<AssessmentSummary> = s.object<AssessmentSummary>(
  {
    assessmentId: s.optional(s.string()),
    directoryId: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    lastUpdateDateTime: s.optional(s.dateTime()),
    status: s.optional(s.string()),
    customerDnsIps: s.optional(s.array(s.string())),
    reportType: s.optional(s.string()),
    _keysMap: {
      assessmentId: "AssessmentId",
      directoryId: "DirectoryId",
      dnsName: "DnsName",
      startTime: "StartTime",
      lastUpdateDateTime: "LastUpdateDateTime",
      status: "Status",
      customerDnsIps: "CustomerDnsIps",
      reportType: "ReportType",
    },
  },
  { additionalProperties: s.json() },
);
