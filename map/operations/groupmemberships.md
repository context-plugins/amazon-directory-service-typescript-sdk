<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groupmemberships — operations

Accessor: `client.groupmemberships` · Source: `src/resources/groupmemberships.ts` · 4 operations · Request and error types: namespace `Groupmemberships`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addGroupMember

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addGroupMember(request: Groupmemberships.AddGroupMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groupmemberships.AddGroupMemberError>`
- **Wire**: `POST /GroupMemberships/AddGroupMember`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groupmemberships.AddGroupMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groupmemberships.AddGroupMemberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupMembershipsAddGroupMemberRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembershipsAddGroupMemberRequest` | `groupMembershipsAddGroupMemberRequestSchema` | `src/models/group-memberships-add-group-member-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listGroupMembers

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroupMembers(request: Groupmemberships.ListGroupMembersRequest, options?: RequestOptions): ApiPromise<ListGroupMembersResult, Groupmemberships.ListGroupMembersError>`
- **Wire**: `POST /GroupMemberships/ListGroupMembers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupMembersResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groupmemberships.ListGroupMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groupmemberships.ListGroupMembersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupMembershipsListGroupMembersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembershipsListGroupMembersRequest` | `groupMembershipsListGroupMembersRequestSchema` | `src/models/group-memberships-list-group-members-request.ts` |
| `ListGroupMembersResult` | `listGroupMembersResultSchema` | `src/models/list-group-members-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listGroupsForMember

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroupsForMember(request: Groupmemberships.ListGroupsForMemberRequest, options?: RequestOptions): ApiPromise<ListGroupsForMemberResult, Groupmemberships.ListGroupsForMemberError>`
- **Wire**: `POST /GroupMemberships/ListGroupsForMember`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupsForMemberResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groupmemberships.ListGroupsForMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groupmemberships.ListGroupsForMemberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupMembershipsListGroupsForMemberRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembershipsListGroupsForMemberRequest` | `groupMembershipsListGroupsForMemberRequestSchema` | `src/models/group-memberships-list-groups-for-member-request.ts` |
| `ListGroupsForMemberResult` | `listGroupsForMemberResultSchema` | `src/models/list-groups-for-member-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### removeGroupMember

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeGroupMember(request: Groupmemberships.RemoveGroupMemberRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groupmemberships.RemoveGroupMemberError>`
- **Wire**: `POST /GroupMemberships/RemoveGroupMember`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groupmemberships.RemoveGroupMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groupmemberships.RemoveGroupMemberRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupMembershipsRemoveGroupMemberRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupMembershipsRemoveGroupMemberRequest` | `groupMembershipsRemoveGroupMemberRequestSchema` | `src/models/group-memberships-remove-group-member-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

