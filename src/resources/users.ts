import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createUserResultSchema, type CreateUserResult } from "../models/create-user-result.js";
import { describeUserResultSchema, type DescribeUserResult } from "../models/describe-user-result.js";
import {
  directoryUnavailableExceptionSchema,
  type DirectoryUnavailableException,
} from "../models/directory-unavailable-exception.js";
import {
  dsDataAccessDeniedExceptionSchema,
  type DsDataAccessDeniedException,
} from "../models/ds-data-access-denied-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listUsersResultSchema, type ListUsersResult } from "../models/list-users-result.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { searchUsersResultSchema, type SearchUsersResult } from "../models/search-users-result.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  usersCreateUserRequestSchema,
  type UsersCreateUserRequest,
} from "../models/users-create-user-request.js";
import {
  usersDeleteUserRequestSchema,
  type UsersDeleteUserRequest,
} from "../models/users-delete-user-request.js";
import {
  usersDescribeUserRequestSchema,
  type UsersDescribeUserRequest,
} from "../models/users-describe-user-request.js";
import {
  usersDisableUserRequestSchema,
  type UsersDisableUserRequest,
} from "../models/users-disable-user-request.js";
import {
  usersListUsersRequestSchema,
  type UsersListUsersRequest,
} from "../models/users-list-users-request.js";
import {
  usersSearchUsersRequestSchema,
  type UsersSearchUsersRequest,
} from "../models/users-search-users-request.js";
import {
  usersUpdateUserRequestSchema,
  type UsersUpdateUserRequest,
} from "../models/users-update-user-request.js";
import type { Servers } from "../servers.js";

export class Users {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create User
   *
   * @remarks
   * Creates a new user.
   *
   * @returns Success
   *
   * @throws {@link Users.CreateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createUser(
    request: Users.CreateUserRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateUserResult, Users.CreateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/CreateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersCreateUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createUserResultSchema },
        errorFactory: Users.CreateUserError,
      },
      options,
    );
  }

  /**
   * Delete User
   *
   * @remarks
   * Deletes a user.
   *
   * @returns Success
   *
   * @throws {@link Users.DeleteUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteUser(
    request: Users.DeleteUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.DeleteUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/DeleteUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersDeleteUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.DeleteUserError,
      },
      options,
    );
  }

  /**
   * Describe User
   *
   * @remarks
   * Returns information about a specific user.
   *
   * @returns Success
   *
   * @throws {@link Users.DescribeUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeUser(
    request: Users.DescribeUserRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeUserResult, Users.DescribeUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/DescribeUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersDescribeUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeUserResultSchema },
        errorFactory: Users.DescribeUserError,
      },
      options,
    );
  }

  /**
   * Disable User
   *
   * @remarks
   * Deactivates an active user account. For information about how to enable an inactive user
   * account, see ResetUserPassword in the Directory Service API Reference.
   *
   * @returns Success
   *
   * @throws {@link Users.DisableUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableUser(
    request: Users.DisableUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.DisableUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/DisableUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersDisableUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.DisableUserError,
      },
      options,
    );
  }

  /**
   * List Users
   *
   * @remarks
   * Returns user information for the specified directory. This operation supports pagination with
   * the use of the NextToken request and response parameters. If more results are available, the
   * ListUsers.NextToken member contains a token that you pass in the next call to ListUsers. This
   * retrieves the next set of items. You can also specify a maximum number of return results with
   * the MaxResults parameter.
   *
   * @returns Success
   *
   * @throws {@link Users.ListUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listUsers(
    request: Users.ListUsersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListUsersResult, Users.ListUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/ListUsers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersListUsersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listUsersResultSchema },
        errorFactory: Users.ListUsersError,
      },
      options,
    );
  }

  /**
   * Search Users
   *
   * @remarks
   * Searches the specified directory for a user. You can find users that match the SearchString
   * parameter with the value of their attributes included in the SearchString parameter. This
   * operation supports pagination with the use of the NextToken request and response parameters. If
   * more results are available, the SearchUsers.NextToken member contains a token that you pass in
   * the next call to SearchUsers. This retrieves the next set of items. You can also specify a
   * maximum number of return results with the MaxResults parameter.
   *
   * @returns Success
   *
   * @throws {@link Users.SearchUsersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchUsers(
    request: Users.SearchUsersRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchUsersResult, Users.SearchUsersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/SearchUsers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersSearchUsersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchUsersResultSchema },
        errorFactory: Users.SearchUsersError,
      },
      options,
    );
  }

  /**
   * Update User
   *
   * @remarks
   * Updates user information.
   *
   * @returns Success
   *
   * @throws {@link Users.UpdateUserError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateUser(
    request: Users.UpdateUserRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Users.UpdateUserError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Users/UpdateUser"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => usersUpdateUserRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Users.UpdateUserError,
      },
      options,
    );
  }
}

export namespace Users {
  export type CreateUserRequest = {
    /** The identifier (ID) of the directory that’s associated with the user. */
    directoryId: string;
    body?: UsersCreateUserRequest;
  };

  export class CreateUserError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateUserError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DeleteUserRequest = {
    /** The identifier (ID) of the directory that's associated with the user. */
    directoryId: string;
    body?: UsersDeleteUserRequest;
  };

  export class DeleteUserError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteUserError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DescribeUserRequest = {
    /** The identifier (ID) of the directory that's associated with the user. */
    directoryId: string;
    body?: UsersDescribeUserRequest;
  };

  export class DescribeUserError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUserError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type DisableUserRequest = {
    /** The identifier (ID) of the directory that's associated with the user. */
    directoryId: string;
    body?: UsersDisableUserRequest;
  };

  export class DisableUserError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableUserError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type ListUsersRequest = {
    /** The identifier (ID) of the directory that's associated with the user. */
    directoryId: string;
    body?: UsersListUsersRequest;
  };

  export class ListUsersError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListUsersError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type SearchUsersRequest = {
    /** The identifier (ID) of the directory that's associated with the user. */
    directoryId: string;
    body?: UsersSearchUsersRequest;
  };

  export class SearchUsersError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchUsersError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }

  export type UpdateUserRequest = {
    /** The identifier (ID) of the directory that's associated with the user. */
    directoryId: string;
    body?: UsersUpdateUserRequest;
  };

  export class UpdateUserError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateUserError> = [
      {
        on: 403,
        kind: "dsDataAccessDeniedException",
        decode: { kind: "json", schema: dsDataAccessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 400,
        kind: "directoryUnavailableException",
        decode: { kind: "json", schema: directoryUnavailableExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
    ];
  }
}
