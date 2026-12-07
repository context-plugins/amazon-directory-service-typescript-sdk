import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import { createGroupResultSchema, type CreateGroupResult } from "../models/create-group-result.js";
import { describeGroupResultSchema, type DescribeGroupResult } from "../models/describe-group-result.js";
import {
  directoryUnavailableExceptionSchema,
  type DirectoryUnavailableException,
} from "../models/directory-unavailable-exception.js";
import {
  dsDataAccessDeniedExceptionSchema,
  type DsDataAccessDeniedException,
} from "../models/ds-data-access-denied-exception.js";
import {
  groupsCreateGroupRequestSchema,
  type GroupsCreateGroupRequest,
} from "../models/groups-create-group-request.js";
import {
  groupsDeleteGroupRequestSchema,
  type GroupsDeleteGroupRequest,
} from "../models/groups-delete-group-request.js";
import {
  groupsDescribeGroupRequestSchema,
  type GroupsDescribeGroupRequest,
} from "../models/groups-describe-group-request.js";
import {
  groupsListGroupsRequestSchema,
  type GroupsListGroupsRequest,
} from "../models/groups-list-groups-request.js";
import {
  groupsSearchGroupsRequestSchema,
  type GroupsSearchGroupsRequest,
} from "../models/groups-search-groups-request.js";
import {
  groupsUpdateGroupRequestSchema,
  type GroupsUpdateGroupRequest,
} from "../models/groups-update-group-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listGroupsResultSchema, type ListGroupsResult } from "../models/list-groups-result.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { searchGroupsResultSchema, type SearchGroupsResult } from "../models/search-groups-result.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Groups {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Group
   *
   * @remarks
   * Creates a new group.
   *
   * @returns Success
   *
   * @throws {@link Groups.CreateGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGroup(
    request: Groups.CreateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<CreateGroupResult, Groups.CreateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Groups/CreateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsCreateGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createGroupResultSchema },
        errorFactory: Groups.CreateGroupError,
      },
      options,
    );
  }

  /**
   * Delete Group
   *
   * @remarks
   * Deletes a group.
   *
   * @returns Success
   *
   * @throws {@link Groups.DeleteGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGroup(
    request: Groups.DeleteGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.DeleteGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Groups/DeleteGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsDeleteGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.DeleteGroupError,
      },
      options,
    );
  }

  /**
   * Describe Group
   *
   * @remarks
   * Returns information about a specific group.
   *
   * @returns Success
   *
   * @throws {@link Groups.DescribeGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGroup(
    request: Groups.DescribeGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<DescribeGroupResult, Groups.DescribeGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Groups/DescribeGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsDescribeGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: describeGroupResultSchema },
        errorFactory: Groups.DescribeGroupError,
      },
      options,
    );
  }

  /**
   * List Groups
   *
   * @remarks
   * Returns group information for the specified directory. This operation supports pagination with
   * the use of the NextToken request and response parameters. If more results are available, the
   * ListGroups.NextToken member contains a token that you pass in the next call to ListGroups. This
   * retrieves the next set of items. You can also specify a maximum number of return results with
   * the MaxResults parameter.
   *
   * @returns Success
   *
   * @throws {@link Groups.ListGroupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroups(
    request: Groups.ListGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGroupsResult, Groups.ListGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Groups/ListGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsListGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listGroupsResultSchema },
        errorFactory: Groups.ListGroupsError,
      },
      options,
    );
  }

  /**
   * Search Groups
   *
   * @remarks
   * Searches the specified directory for a group. You can find groups that match the SearchString
   * parameter with the value of their attributes included in the SearchString parameter. This
   * operation supports pagination with the use of the NextToken request and response parameters. If
   * more results are available, the SearchGroups.NextToken member contains a token that you pass in
   * the next call to SearchGroups. This retrieves the next set of items. You can also specify a
   * maximum number of return results with the MaxResults parameter.
   *
   * @returns Success
   *
   * @throws {@link Groups.SearchGroupsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  searchGroups(
    request: Groups.SearchGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<SearchGroupsResult, Groups.SearchGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Groups/SearchGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsSearchGroupsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: searchGroupsResultSchema },
        errorFactory: Groups.SearchGroupsError,
      },
      options,
    );
  }

  /**
   * Update Group
   *
   * @remarks
   * Updates group information.
   *
   * @returns Success
   *
   * @throws {@link Groups.UpdateGroupError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGroup(
    request: Groups.UpdateGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groups.UpdateGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi("/Groups/UpdateGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupsUpdateGroupRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groups.UpdateGroupError,
      },
      options,
    );
  }
}

export namespace Groups {
  export type CreateGroupRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupsCreateGroupRequest;
  };

  export class CreateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateGroupError> = [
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

  export type DeleteGroupRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupsDeleteGroupRequest;
  };

  export class DeleteGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGroupError> = [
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

  export type DescribeGroupRequest = {
    /** The Identifier (ID) of the directory associated with the group. */
    directoryId: string;
    body?: GroupsDescribeGroupRequest;
  };

  export class DescribeGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGroupError> = [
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

  export type ListGroupsRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupsListGroupsRequest;
  };

  export class ListGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsError> = [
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

  export type SearchGroupsRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupsSearchGroupsRequest;
  };

  export class SearchGroupsError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SearchGroupsError> = [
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

  export type UpdateGroupRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupsUpdateGroupRequest;
  };

  export class UpdateGroupError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGroupError> = [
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
