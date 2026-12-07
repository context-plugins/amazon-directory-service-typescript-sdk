<!-- Generated file — do not edit; regenerated with the SDK. -->

# Users — operations

Accessor: `client.users` · Source: `src/resources/users.ts` · 7 operations · Request and error types: namespace `Users`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createUser

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createUser(request: Users.CreateUserRequest, options?: RequestOptions): ApiPromise<CreateUserResult, Users.CreateUserError>`
- **Wire**: `POST /Users/CreateUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateUserResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.CreateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.CreateUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersCreateUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersCreateUserRequest` | `usersCreateUserRequestSchema` | `src/models/users-create-user-request.ts` |
| `CreateUserResult` | `createUserResultSchema` | `src/models/create-user-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteUser

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteUser(request: Users.DeleteUserRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.DeleteUserError>`
- **Wire**: `POST /Users/DeleteUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.DeleteUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.DeleteUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersDeleteUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersDeleteUserRequest` | `usersDeleteUserRequestSchema` | `src/models/users-delete-user-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### describeUser

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeUser(request: Users.DescribeUserRequest, options?: RequestOptions): ApiPromise<DescribeUserResult, Users.DescribeUserError>`
- **Wire**: `POST /Users/DescribeUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeUserResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.DescribeUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.DescribeUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersDescribeUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersDescribeUserRequest` | `usersDescribeUserRequestSchema` | `src/models/users-describe-user-request.ts` |
| `DescribeUserResult` | `describeUserResultSchema` | `src/models/describe-user-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### disableUser

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `disableUser(request: Users.DisableUserRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.DisableUserError>`
- **Wire**: `POST /Users/DisableUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.DisableUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.DisableUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersDisableUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersDisableUserRequest` | `usersDisableUserRequestSchema` | `src/models/users-disable-user-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### listUsers

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listUsers(request: Users.ListUsersRequest, options?: RequestOptions): ApiPromise<ListUsersResult, Users.ListUsersError>`
- **Wire**: `POST /Users/ListUsers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListUsersResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.ListUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.ListUsersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersListUsersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersListUsersRequest` | `usersListUsersRequestSchema` | `src/models/users-list-users-request.ts` |
| `ListUsersResult` | `listUsersResultSchema` | `src/models/list-users-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### searchUsers

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `searchUsers(request: Users.SearchUsersRequest, options?: RequestOptions): ApiPromise<SearchUsersResult, Users.SearchUsersError>`
- **Wire**: `POST /Users/SearchUsers`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchUsersResult`
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.SearchUsersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.SearchUsersRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersSearchUsersRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersSearchUsersRequest` | `usersSearchUsersRequestSchema` | `src/models/users-search-users-request.ts` |
| `SearchUsersResult` | `searchUsersResultSchema` | `src/models/search-users-result.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateUser

- **Server**: `defaultAwsDirectoryServiceGroupmembershipsApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateUser(request: Users.UpdateUserRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Users.UpdateUserError>`
- **Wire**: `POST /Users/UpdateUser`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Users.UpdateUserError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dsDataAccessDeniedException"` [403] `DsDataAccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"directoryUnavailableException"` [400] `DirectoryUnavailableException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Users.UpdateUserRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `directoryId` | `query` | `DirectoryId` | `string` | yes |
| `body` | `body` | — | `UsersUpdateUserRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UsersUpdateUserRequest` | `usersUpdateUserRequestSchema` | `src/models/users-update-user-request.ts` |
| `DsDataAccessDeniedException` | `dsDataAccessDeniedExceptionSchema` | `src/models/ds-data-access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `DirectoryUnavailableException` | `directoryUnavailableExceptionSchema` | `src/models/directory-unavailable-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

