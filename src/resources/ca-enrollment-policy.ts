import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApiSchema,
  type XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi,
} from "../models/xamz-target-aws-directory-service-ca-enrollment-policy-api.js";
import {
  xAmzTargetDisableCaEnrollmentPolicySchema,
  type XAmzTargetDisableCaEnrollmentPolicy,
} from "../models/xamz-target-disable-ca-enrollment-policy.js";
import {
  xAmzTargetEnableCaEnrollmentPolicySchema,
  type XAmzTargetEnableCaEnrollmentPolicy,
} from "../models/xamz-target-enable-ca-enrollment-policy.js";
import type { Servers } from "../servers.js";

export class CaEnrollmentPolicy {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe CAEnrollment Policy
   *
   * @remarks
   * Retrieves detailed information about the certificate authority (CA) enrollment policy for the
   * specified directory. This policy determines how client certificates are automatically enrolled
   * and managed through Amazon Web Services Private Certificate Authority.
   *
   * @returns Success
   *
   * @throws {@link CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCaEnrollmentPolicy(
    request: CaEnrollmentPolicy.DescribeCaEnrollmentPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCAEnrollmentPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError,
      },
      options,
    );
  }

  /**
   * Disable CAEnrollment Policy
   *
   * @remarks
   * Disables the certificate authority (CA) enrollment policy for the specified directory. This
   * stops automatic certificate enrollment and management for domain-joined clients, but does not
   * affect existing certificates. Disabling the CA enrollment policy prevents new certificates from
   * being automatically enrolled, but existing certificates remain valid and functional until they
   * expire.
   *
   * @returns Success
   *
   * @throws {@link CaEnrollmentPolicy.DisableCaEnrollmentPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableCaEnrollmentPolicy(
    request: CaEnrollmentPolicy.DisableCaEnrollmentPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CaEnrollmentPolicy.DisableCaEnrollmentPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableCAEnrollmentPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisableCaEnrollmentPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CaEnrollmentPolicy.DisableCaEnrollmentPolicyError,
      },
      options,
    );
  }

  /**
   * Enable CAEnrollment Policy
   *
   * @remarks
   * Enables certificate authority (CA) enrollment policy for the specified directory. This allows
   * domain-joined clients to automatically request and receive certificates from the specified
   * Amazon Web Services Private Certificate Authority. Before enabling CA enrollment, ensure that
   * the PCA connector is properly configured and accessible from the directory. The connector must
   * be in an active state and have the necessary permissions.
   *
   * @returns Success
   *
   * @throws {@link CaEnrollmentPolicy.EnableCaEnrollmentPolicyError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableCaEnrollmentPolicy(
    request: CaEnrollmentPolicy.EnableCaEnrollmentPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, CaEnrollmentPolicy.EnableCaEnrollmentPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableCAEnrollmentPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetEnableCaEnrollmentPolicySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: CaEnrollmentPolicy.EnableCaEnrollmentPolicyError,
      },
      options,
    );
  }
}

export namespace CaEnrollmentPolicy {
  export type DescribeCaEnrollmentPolicyRequestParams = {
    xAmzTarget: XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi;
  };

  export class DescribeCaEnrollmentPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCaEnrollmentPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableCaEnrollmentPolicyRequestParams = {
    xAmzTarget: XAmzTargetDisableCaEnrollmentPolicy;
  };

  export class DisableCaEnrollmentPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableCaEnrollmentPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableCaEnrollmentPolicyRequestParams = {
    xAmzTarget: XAmzTargetEnableCaEnrollmentPolicy;
  };

  export class EnableCaEnrollmentPolicyError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableCaEnrollmentPolicyError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
