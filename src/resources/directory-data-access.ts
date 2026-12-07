import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDirectoryServiceDirectoryDataAccessApiSchema,
  type XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi,
} from "../models/xamz-target-aws-directory-service-directory-data-access-api.js";
import {
  xAmzTargetDisableDirectoryDataAccessSchema,
  type XAmzTargetDisableDirectoryDataAccess,
} from "../models/xamz-target-disable-directory-data-access.js";
import {
  xAmzTargetEnableDirectoryDataAccessSchema,
  type XAmzTargetEnableDirectoryDataAccess,
} from "../models/xamz-target-enable-directory-data-access.js";
import type { Servers } from "../servers.js";

export class DirectoryDataAccess {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Directory Data Access
   *
   * @remarks
   * Obtains status of directory data access enablement through the Directory Service Data API for
   * the specified directory.
   *
   * @returns Success
   *
   * @throws {@link DirectoryDataAccess.DescribeDirectoryDataAccessError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDirectoryDataAccess(
    request: DirectoryDataAccess.DescribeDirectoryDataAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DirectoryDataAccess.DescribeDirectoryDataAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDirectoryDataAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDirectoryServiceDirectoryDataAccessApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DirectoryDataAccess.DescribeDirectoryDataAccessError,
      },
      options,
    );
  }

  /**
   * Disable Directory Data Access
   *
   * @remarks
   * Deactivates access to directory data via the Directory Service Data API for the specified
   * directory. For more information, see Directory Service Data API Reference.
   *
   * @returns Success
   *
   * @throws {@link DirectoryDataAccess.DisableDirectoryDataAccessError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableDirectoryDataAccess(
    request: DirectoryDataAccess.DisableDirectoryDataAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DirectoryDataAccess.DisableDirectoryDataAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableDirectoryDataAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisableDirectoryDataAccessSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DirectoryDataAccess.DisableDirectoryDataAccessError,
      },
      options,
    );
  }

  /**
   * Enable Directory Data Access
   *
   * @remarks
   * Enables access to directory data via the Directory Service Data API for the specified
   * directory. For more information, see Directory Service Data API Reference.
   *
   * @returns Success
   *
   * @throws {@link DirectoryDataAccess.EnableDirectoryDataAccessError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableDirectoryDataAccess(
    request: DirectoryDataAccess.EnableDirectoryDataAccessRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, DirectoryDataAccess.EnableDirectoryDataAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableDirectoryDataAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetEnableDirectoryDataAccessSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DirectoryDataAccess.EnableDirectoryDataAccessError,
      },
      options,
    );
  }
}

export namespace DirectoryDataAccess {
  export type DescribeDirectoryDataAccessRequestParams = {
    xAmzTarget: XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi;
  };

  export class DescribeDirectoryDataAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDirectoryDataAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableDirectoryDataAccessRequestParams = {
    xAmzTarget: XAmzTargetDisableDirectoryDataAccess;
  };

  export class DisableDirectoryDataAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableDirectoryDataAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableDirectoryDataAccessRequestParams = {
    xAmzTarget: XAmzTargetEnableDirectoryDataAccess;
  };

  export class EnableDirectoryDataAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableDirectoryDataAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
