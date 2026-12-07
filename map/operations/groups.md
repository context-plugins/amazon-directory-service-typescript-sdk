<!-- Generated file — do not edit; regenerated with the SDK. -->

# Groups — operations

Accessor: `client.groups` · Source: `src/resources/groups.ts` · 6 operations · Request and error types: namespace `Groups`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGroup

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createGroup(request: Groups.CreateGroupRequest, options?: RequestOptions): ApiPromise<CreateGroupResult, Groups.CreateGroupError>`
- **Wire**: `POST /Groups/CreateGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateGroupResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groups.CreateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.CreateGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupsCreateGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsCreateGroupRequest` | `groupsCreateGroupRequestSchema` | `src/models/groups-create-group-request.ts` |
| `CreateGroupResult` | `createGroupResultSchema` | `src/models/create-group-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteGroup

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteGroup(request: Groups.DeleteGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.DeleteGroupError>`
- **Wire**: `POST /Groups/DeleteGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groups.DeleteGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.DeleteGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupsDeleteGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsDeleteGroupRequest` | `groupsDeleteGroupRequestSchema` | `src/models/groups-delete-group-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeGroup

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeGroup(request: Groups.DescribeGroupRequest, options?: RequestOptions): ApiPromise<DescribeGroupResult, Groups.DescribeGroupError>`
- **Wire**: `POST /Groups/DescribeGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeGroupResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groups.DescribeGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.DescribeGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupsDescribeGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsDescribeGroupRequest` | `groupsDescribeGroupRequestSchema` | `src/models/groups-describe-group-request.ts` |
| `DescribeGroupResult` | `describeGroupResultSchema` | `src/models/describe-group-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listGroups

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listGroups(request: Groups.ListGroupsRequest, options?: RequestOptions): ApiPromise<ListGroupsResult, Groups.ListGroupsError>`
- **Wire**: `POST /Groups/ListGroups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListGroupsResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groups.ListGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.ListGroupsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupsListGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsListGroupsRequest` | `groupsListGroupsRequestSchema` | `src/models/groups-list-groups-request.ts` |
| `ListGroupsResult` | `listGroupsResultSchema` | `src/models/list-groups-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchGroups

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchGroups(request: Groups.SearchGroupsRequest, options?: RequestOptions): ApiPromise<SearchGroupsResult, Groups.SearchGroupsError>`
- **Wire**: `POST /Groups/SearchGroups`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchGroupsResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groups.SearchGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.SearchGroupsRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupsSearchGroupsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsSearchGroupsRequest` | `groupsSearchGroupsRequestSchema` | `src/models/groups-search-groups-request.ts` |
| `SearchGroupsResult` | `searchGroupsResultSchema` | `src/models/search-groups-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateGroup

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateGroup(request: Groups.UpdateGroupRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Groups.UpdateGroupError>`
- **Wire**: `POST /Groups/UpdateGroup`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Groups.UpdateGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Groups.UpdateGroupRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `GroupsUpdateGroupRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `GroupsUpdateGroupRequest` | `groupsUpdateGroupRequestSchema` | `src/models/groups-update-group-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

