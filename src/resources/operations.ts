import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetCreateHybridAdSchema,
  type XAmzTargetCreateHybridAd,
} from "../models/xamz-target-create-hybrid-ad.js";
import {
  xAmzTargetDescribeHybridAdUpdateSchema,
  type XAmzTargetDescribeHybridAdUpdate,
} from "../models/xamz-target-describe-hybrid-ad-update.js";
import {
  xAmzTargetRestoreFromSnapshotSchema,
  type XAmzTargetRestoreFromSnapshot,
} from "../models/xamz-target-restore-from-snapshot.js";
import {
  xAmzTargetShareDirectorySchema,
  type XAmzTargetShareDirectory,
} from "../models/xamz-target-share-directory.js";
import {
  xAmzTargetUnshareDirectorySchema,
  type XAmzTargetUnshareDirectory,
} from "../models/xamz-target-unshare-directory.js";
import {
  xAmzTargetUpdateHybridAdSchema,
  type XAmzTargetUpdateHybridAd,
} from "../models/xamz-target-update-hybrid-ad.js";
import {
  xAmzTargetVerifyTrustSchema,
  type XAmzTargetVerifyTrust,
} from "../models/xamz-target-verify-trust.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Hybrid AD
   *
   * @remarks
   * Creates a hybrid directory that connects your self-managed Active Directory (AD) infrastructure
   * and Amazon Web Services. You must have a successful directory assessment using
   * StartADAssessment to validate your environment compatibility before you use this operation.
   * Updates are applied asynchronously. Use DescribeDirectories to monitor the progress of
   * directory creation.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateHybridAdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createHybridAd(
    request: Operations.CreateHybridAdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateHybridAdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateHybridAD"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateHybridAdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateHybridAdError,
      },
      options,
    );
  }

  /**
   * Describe Hybrid ADUpdate
   *
   * @remarks
   * Retrieves information about update activities for a hybrid directory. This operation provides
   * details about configuration changes, administrator account updates, and self-managed instance
   * settings (IDs and DNS IPs).
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeHybridAdUpdateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeHybridAdUpdate(
    request: Operations.DescribeHybridAdUpdateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeHybridAdUpdateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeHybridADUpdate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeHybridAdUpdateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeHybridAdUpdateError,
      },
      options,
    );
  }

  /**
   * Restore From Snapshot
   *
   * @remarks
   * Restores a directory using an existing directory snapshot. When you restore a directory from a
   * snapshot, any changes made to the directory after the snapshot date are overwritten. This
   * action returns as soon as the restore operation is initiated. You can monitor the progress of
   * the restore operation by calling the DescribeDirectories operation with the directory
   * identifier. When the DirectoryDescription.Stage value changes to Active, the restore operation
   * is complete.
   *
   * @returns Success
   *
   * @throws {@link Operations.RestoreFromSnapshot2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreFromSnapshot2(
    request: Operations.RestoreFromSnapshot2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RestoreFromSnapshot2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRestoreFromSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RestoreFromSnapshot2Error,
      },
      options,
    );
  }

  /**
   * Share Directory
   *
   * @remarks
   * Shares a specified directory (DirectoryId) in your Amazon Web Services account (directory
   * owner) with another Amazon Web Services account (directory consumer). With this operation you
   * can use your directory from any Amazon Web Services account and from any Amazon VPC within an
   * Amazon Web Services Region. When you share your Managed Microsoft AD directory, Directory
   * Service creates a shared directory in the directory consumer account. This shared directory
   * contains the metadata to provide access to the directory within the directory owner account.
   * The shared directory is visible in all VPCs in the directory consumer account. The ShareMethod
   * parameter determines whether the specified directory can be shared between Amazon Web Services
   * accounts inside the same Amazon Web Services organization (ORGANIZATIONS). It also determines
   * whether you can share the directory with any other Amazon Web Services account either inside or
   * outside of the organization (HANDSHAKE). The ShareNotes parameter is only used when HANDSHAKE
   * is called, which sends a directory sharing request to the directory consumer.
   *
   * @returns Success
   *
   * @throws {@link Operations.ShareDirectory2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  shareDirectory2(
    request: Operations.ShareDirectory2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ShareDirectory2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ShareDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetShareDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ShareDirectory2Error,
      },
      options,
    );
  }

  /**
   * Unshare Directory
   *
   * @remarks
   * Stops the directory sharing between the directory owner and consumer accounts.
   *
   * @returns Success
   *
   * @throws {@link Operations.UnshareDirectory2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unshareDirectory2(
    request: Operations.UnshareDirectory2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UnshareDirectory2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnshareDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUnshareDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UnshareDirectory2Error,
      },
      options,
    );
  }

  /**
   * Update Hybrid AD
   *
   * @remarks
   * Updates the configuration of an existing hybrid directory. You can recover hybrid directory
   * administrator account or modify self-managed instance settings. Updates are applied
   * asynchronously. Use DescribeHybridADUpdate to monitor the progress of configuration changes.
   * The InstanceIds must have a one-to-one correspondence with CustomerDnsIps, meaning that if the
   * IP address for instance i-10243410 is 10.24.34.100 and the IP address for instance i-10243420
   * is 10.24.34.200, then the input arrays must maintain the same order relationship, either
   * [10.24.34.100, 10.24.34.200] paired with [i-10243410, i-10243420] or [10.24.34.200,
   * 10.24.34.100] paired with [i-10243420, i-10243410]. You must provide at least one update to
   * UpdateHybridADRequest$HybridAdministratorAccountUpdate or
   * UpdateHybridADRequest$SelfManagedInstancesSettings.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateHybridAdError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateHybridAd(
    request: Operations.UpdateHybridAdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UpdateHybridAdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateHybridAD"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateHybridAdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UpdateHybridAdError,
      },
      options,
    );
  }

  /**
   * Verify Trust
   *
   * @remarks
   * Directory Service for Microsoft Active Directory allows you to configure and verify trust
   * relationships. This action verifies a trust relationship between your Managed Microsoft AD
   * directory and an external domain.
   *
   * @returns Success
   *
   * @throws {@link Operations.VerifyTrust2Error} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  verifyTrust2(
    request: Operations.VerifyTrust2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.VerifyTrust2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#VerifyTrust"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetVerifyTrustSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.VerifyTrust2Error,
      },
      options,
    );
  }
}

export namespace Operations {
  export type CreateHybridAdRequestParams = {
    xAmzTarget: XAmzTargetCreateHybridAd;
  };

  export class CreateHybridAdError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateHybridAdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeHybridAdUpdateRequestParams = {
    xAmzTarget: XAmzTargetDescribeHybridAdUpdate;
  };

  export class DescribeHybridAdUpdateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeHybridAdUpdateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RestoreFromSnapshot2Request = {
    xAmzTarget: XAmzTargetRestoreFromSnapshot;
  };

  export class RestoreFromSnapshot2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RestoreFromSnapshot2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ShareDirectory2Request = {
    xAmzTarget: XAmzTargetShareDirectory;
  };

  export class ShareDirectory2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ShareDirectory2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UnshareDirectory2Request = {
    xAmzTarget: XAmzTargetUnshareDirectory;
  };

  export class UnshareDirectory2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UnshareDirectory2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateHybridAdRequestParams = {
    xAmzTarget: XAmzTargetUpdateHybridAd;
  };

  export class UpdateHybridAdError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateHybridAdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type VerifyTrust2Request = {
    xAmzTarget: XAmzTargetVerifyTrust;
  };

  export class VerifyTrust2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyTrust2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
