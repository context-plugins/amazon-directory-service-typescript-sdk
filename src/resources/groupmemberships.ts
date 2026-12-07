import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  directoryUnavailableExceptionSchema,
  type DirectoryUnavailableException,
} from "../models/directory-unavailable-exception.js";
import {
  dsDataAccessDeniedExceptionSchema,
  type DsDataAccessDeniedException,
} from "../models/ds-data-access-denied-exception.js";
import {
  groupMembershipsAddGroupMemberRequestSchema,
  type GroupMembershipsAddGroupMemberRequest,
} from "../models/group-memberships-add-group-member-request.js";
import {
  groupMembershipsListGroupMembersRequestSchema,
  type GroupMembershipsListGroupMembersRequest,
} from "../models/group-memberships-list-group-members-request.js";
import {
  groupMembershipsListGroupsForMemberRequestSchema,
  type GroupMembershipsListGroupsForMemberRequest,
} from "../models/group-memberships-list-groups-for-member-request.js";
import {
  groupMembershipsRemoveGroupMemberRequestSchema,
  type GroupMembershipsRemoveGroupMemberRequest,
} from "../models/group-memberships-remove-group-member-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listGroupMembersResultSchema,
  type ListGroupMembersResult,
} from "../models/list-group-members-result.js";
import {
  listGroupsForMemberResultSchema,
  type ListGroupsForMemberResult,
} from "../models/list-groups-for-member-result.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import type { Servers } from "../servers.js";

export class Groupmemberships {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Group Member
   *
   * @remarks
   * Adds an existing user, group, or computer as a group member.
   *
   * @returns Success
   *
   * @throws {@link Groupmemberships.AddGroupMemberError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addGroupMember(
    request: Groupmemberships.AddGroupMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groupmemberships.AddGroupMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi(
          "/GroupMemberships/AddGroupMember",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupMembershipsAddGroupMemberRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groupmemberships.AddGroupMemberError,
      },
      options,
    );
  }

  /**
   * List Group Members
   *
   * @remarks
   * Returns member information for the specified group. This operation supports pagination with the
   * use of the NextToken request and response parameters. If more results are available, the
   * ListGroupMembers.NextToken member contains a token that you pass in the next call to
   * ListGroupMembers. This retrieves the next set of items. You can also specify a maximum number
   * of return results with the MaxResults parameter.
   *
   * @returns Success
   *
   * @throws {@link Groupmemberships.ListGroupMembersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupMembers(
    request: Groupmemberships.ListGroupMembersRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGroupMembersResult, Groupmemberships.ListGroupMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi(
          "/GroupMemberships/ListGroupMembers",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupMembershipsListGroupMembersRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listGroupMembersResultSchema },
        errorFactory: Groupmemberships.ListGroupMembersError,
      },
      options,
    );
  }

  /**
   * List Groups For Member
   *
   * @remarks
   * Returns group information for the specified member. This operation supports pagination with the
   * use of the NextToken request and response parameters. If more results are available, the
   * ListGroupsForMember.NextToken member contains a token that you pass in the next call to
   * ListGroupsForMember. This retrieves the next set of items. You can also specify a maximum
   * number of return results with the MaxResults parameter.
   *
   * @returns Success
   *
   * @throws {@link Groupmemberships.ListGroupsForMemberError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGroupsForMember(
    request: Groupmemberships.ListGroupsForMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<ListGroupsForMemberResult, Groupmemberships.ListGroupsForMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi(
          "/GroupMemberships/ListGroupsForMember",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupMembershipsListGroupsForMemberRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listGroupsForMemberResultSchema },
        errorFactory: Groupmemberships.ListGroupsForMemberError,
      },
      options,
    );
  }

  /**
   * Remove Group Member
   *
   * @remarks
   * Removes a member from a group.
   *
   * @returns Success
   *
   * @throws {@link Groupmemberships.RemoveGroupMemberError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeGroupMember(
    request: Groupmemberships.RemoveGroupMemberRequest,
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Groupmemberships.RemoveGroupMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultAwsDirectoryServiceGroupmembershipsApi(
          "/GroupMemberships/RemoveGroupMember",
        ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [{ name: "DirectoryId", value: request.directoryId, schema: s.string() }],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => groupMembershipsRemoveGroupMemberRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Groupmemberships.RemoveGroupMemberError,
      },
      options,
    );
  }
}

export namespace Groupmemberships {
  export type AddGroupMemberRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupMembershipsAddGroupMemberRequest;
  };

  export class AddGroupMemberError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddGroupMemberError> = [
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

  export type ListGroupMembersRequest = {
    /** The identifier (ID) of the directory that's associated with the group. */
    directoryId: string;
    body?: GroupMembershipsListGroupMembersRequest;
  };

  export class ListGroupMembersError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupMembersError> = [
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

  export type ListGroupsForMemberRequest = {
    /** The identifier (ID) of the directory that's associated with the member. */
    directoryId: string;
    body?: GroupMembershipsListGroupsForMemberRequest;
  };

  export class ListGroupsForMemberError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListGroupsForMemberError> = [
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

  export type RemoveGroupMemberRequest = {
    /** The identifier (ID) of the directory that's associated with the member. */
    directoryId: string;
    body?: GroupMembershipsRemoveGroupMemberRequest;
  };

  export class RemoveGroupMemberError extends ApiError {
    declare readonly payload:
      | Declared<"dsDataAccessDeniedException", DsDataAccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"directoryUnavailableException", DirectoryUnavailableException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveGroupMemberError> = [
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
