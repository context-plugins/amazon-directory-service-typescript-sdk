import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDescribeAdAssessmentSchema,
  type XAmzTargetDescribeAdAssessment,
} from "../models/xamz-target-describe-ad-assessment.js";
import {
  xAmzTargetListAdAssessmentsSchema,
  type XAmzTargetListAdAssessments,
} from "../models/xamz-target-list-ad-assessments.js";
import {
  xAmzTargetStartAdAssessmentSchema,
  type XAmzTargetStartAdAssessment,
} from "../models/xamz-target-start-ad-assessment.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AdAssessment {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete ADAssessment
   *
   * @remarks
   * Deletes a directory assessment and all associated data. This operation permanently removes the
   * assessment results, validation reports, and configuration information. You cannot delete
   * system-initiated assessments. You can delete customer-created assessments even if they are in
   * progress.
   *
   * @returns Success
   *
   * @throws {@link AdAssessment.DeleteAdAssessmentError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAdAssessment(
    request: AdAssessment.DeleteAdAssessmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdAssessment.DeleteAdAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteADAssessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdAssessment.DeleteAdAssessmentError,
      },
      options,
    );
  }

  /**
   * Describe ADAssessment
   *
   * @remarks
   * Retrieves detailed information about a directory assessment, including its current status,
   * validation results, and configuration details. Use this operation to monitor assessment
   * progress and review results.
   *
   * @returns Success
   *
   * @throws {@link AdAssessment.DescribeAdAssessmentError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAdAssessment(
    request: AdAssessment.DescribeAdAssessmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdAssessment.DescribeAdAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeADAssessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeAdAssessmentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdAssessment.DescribeAdAssessmentError,
      },
      options,
    );
  }

  /**
   * List ADAssessments
   *
   * @remarks
   * Retrieves a list of directory assessments for the specified directory or all assessments in
   * your account. Use this operation to monitor assessment status and manage multiple assessments.
   *
   * @returns Success
   *
   * @throws {@link AdAssessment.ListAdAssessmentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAdAssessments(
    request: AdAssessment.ListAdAssessmentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdAssessment.ListAdAssessmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListADAssessments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAdAssessmentsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdAssessment.ListAdAssessmentsError,
      },
      options,
    );
  }

  /**
   * Start ADAssessment
   *
   * @remarks
   * Initiates a directory assessment to validate your self-managed AD environment for hybrid domain
   * join. The assessment checks compatibility and connectivity of the self-managed AD environment.
   * A directory assessment is automatically created when you create a hybrid directory. There are
   * two types of assessments: CUSTOMER and SYSTEM. Your Amazon Web Services account has a limit of
   * 100 CUSTOMER directory assessments. The assessment process typically takes 30 minutes or more
   * to complete. The assessment process is asynchronous and you can monitor it with
   * DescribeADAssessment. The InstanceIds must have a one-to-one correspondence with
   * CustomerDnsIps, meaning that if the IP address for instance i-10243410 is 10.24.34.100 and the
   * IP address for instance i-10243420 is 10.24.34.200, then the input arrays must maintain the
   * same order relationship, either [10.24.34.100, 10.24.34.200] paired with [i-10243410,
   * i-10243420] or [10.24.34.200, 10.24.34.100] paired with [i-10243420, i-10243410]. Note: You
   * must provide exactly one DirectoryId or AssessmentConfiguration.
   *
   * @returns Success
   *
   * @throws {@link AdAssessment.StartAdAssessmentError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAdAssessment(
    request: AdAssessment.StartAdAssessmentRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AdAssessment.StartAdAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartADAssessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartAdAssessmentSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AdAssessment.StartAdAssessmentError,
      },
      options,
    );
  }
}

export namespace AdAssessment {
  export type DeleteAdAssessmentRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DeleteAdAssessmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAdAssessmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAdAssessmentRequestParams = {
    xAmzTarget: XAmzTargetDescribeAdAssessment;
  };

  export class DescribeAdAssessmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAdAssessmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListAdAssessmentsRequestParams = {
    xAmzTarget: XAmzTargetListAdAssessments;
  };

  export class ListAdAssessmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListAdAssessmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartAdAssessmentRequestParams = {
    xAmzTarget: XAmzTargetStartAdAssessment;
  };

  export class StartAdAssessmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartAdAssessmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
