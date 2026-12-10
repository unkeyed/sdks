# @unkey/api

Developer-friendly & type-safe Typescript SDK specifically catered to leverage *@unkey/api* API.

<div align="left">
    <a href="https://www.speakeasy.com/?utm_source=@unkey/api&utm_campaign=typescript"><img src="https://custom-icon-badges.demolab.com/badge/-Built%20By%20Speakeasy-212015?style=for-the-badge&logoColor=FBE331&logo=speakeasy&labelColor=545454" /></a>
    <a href="https://opensource.org/licenses/MIT">
        <img src="https://img.shields.io/badge/License-MIT-blue.svg" style="width: 100px; height: 28px;" />
    </a>
</div>



<!-- Start Summary [summary] -->
## Summary

Unkey API: Unkey's API provides programmatic access for all resources within our platform.


### Authentication
#
This API accepts HTTP Bearer credentials. Public integrations use root keys. Dashboard-originated requests use a short-lived dashboard proxy JWT minted by the dashboard server. Most endpoints require permissions associated with the authenticated principal. When making public API requests, include your root key in the `Authorization` header:
```
Authorization: Bearer unkey_xxxxxxxxxxx
```

All responses follow a consistent envelope structure that separates operational metadata from actual data. This design provides several benefits:
- Debugging: Every response includes a unique requestId for tracing issues
- Consistency: Predictable response format across all endpoints
- Extensibility: Easy to add new metadata without breaking existing integrations
- Error Handling: Unified error format with actionable information

### Success Response Format:
```json
{
  "meta": {
    "requestId": "req_123456"
  },
  "data": {
    // Actual response data here
  }
}
```

The meta object contains operational information:
- `requestId`: Unique identifier for this request (essential for support)

The data object contains the actual response data specific to each endpoint.

### Paginated Response Format:
```json
{
  "meta": {
    "requestId": "req_123456"
  },
  "data": [
    // Array of results
  ],
  "pagination": {
    "cursor": "next_page_token",
    "hasMore": true
  }
}
```

The pagination object appears on list endpoints and contains:
- `cursor`: Token for requesting the next page
- `hasMore`: Whether more results are available

### Error Response Format:
```json
{
  "meta": {
    "requestId": "req_2c9a0jf23l4k567"
  },
  "error": {
    "detail": "The resource you are attempting to modify is protected and cannot be changed",
    "status": 403,
    "title": "Forbidden",
    "type": "https://unkey.com/docs/errors/unkey/application/protected_resource"
  }
}
```

Error responses include comprehensive diagnostic information:
- `title`: Human-readable error summary
- `detail`: Specific description of what went wrong
- `status`: HTTP status code
- `type`: Link to error documentation
- `errors`: Array of validation errors (for 400 responses)

This structure ensures you always have the context needed to debug issues and take corrective action.
<!-- End Summary [summary] -->

<!-- Start Table of Contents [toc] -->
## Table of Contents
<!-- $toc-max-depth=2 -->
* [@unkey/api](#unkeyapi)
  * [SDK Installation](#sdk-installation)
  * [Requirements](#requirements)
  * [SDK Example Usage](#sdk-example-usage)
  * [Authentication](#authentication)
  * [Available Resources and Operations](#available-resources-and-operations)
  * [Standalone functions](#standalone-functions)
  * [Pagination](#pagination)
  * [Retries](#retries)
  * [Error Handling](#error-handling)
  * [Server Selection](#server-selection)
  * [Custom HTTP Client](#custom-http-client)
  * [Debugging](#debugging)
* [Development](#development)
  * [Maturity](#maturity)
  * [Contributions](#contributions)

<!-- End Table of Contents [toc] -->

<!-- Start SDK Installation [installation] -->
## SDK Installation

The SDK can be installed with either [npm](https://www.npmjs.com/), [pnpm](https://pnpm.io/), [bun](https://bun.sh/) or [yarn](https://classic.yarnpkg.com/en/) package managers.

### NPM

```bash
npm add @unkey/api
```

### PNPM

```bash
pnpm add @unkey/api
```

### Bun

```bash
bun add @unkey/api
```

### Yarn

```bash
yarn add @unkey/api
```

> [!NOTE]
> This package is published with CommonJS and ES Modules (ESM) support.
<!-- End SDK Installation [installation] -->

<!-- Start Requirements [requirements] -->
## Requirements

For supported JavaScript runtimes, please consult [RUNTIMES.md](RUNTIMES.md).

### Lazy operation loading in Node.js

The `/node` entry point and its lazy SDK classes are generated for every SDK. No `gen.yaml` flag is needed; Node.js applications opt in to loading operation functions on first use by changing their import:

```typescript
import { Unkey } from "@unkey/api/node";

const sdk = new Unkey();
```

The `/node` entry point keeps the same method signatures, pagination behaviour, and response helpers. Operation modules load through dynamic imports when a method is called. Models and error classes are shared with the standard entry points, rather than bundled into separate copies.

The standard package entry point and SDK subpaths retain their static imports. Keep using those entry points in browser bundles, including IIFE and UMD builds, to avoid dynamic-import chunks. Custom root exports may still load additional modules.

The Node SDK classes live in `src/sdk/*.lazy.ts`. Custom code regions in the standard SDK classes are not copied to these classes; apply any required customisations to their separate regions. Accept-header enums have the same values, but their enum objects are specific to each entry point.

Generated model schemas are constructed synchronously and cached on first use with either entry point. Importing a model does not construct its schema; parsing or inspecting a schema does. This does not require changing the configured Zod version.

`Object.freeze`, `Object.seal`, and `Object.preventExtensions` construct the schema and apply to the cached Zod object. Zod's own restrictions on frozen schemas still apply, including methods that install properties on first access.
<!-- End Requirements [requirements] -->

<!-- Start SDK Example Usage [usage] -->
## SDK Example Usage

### Example

```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.analytics.getGatewayRequests({
    query:
      "SELECT path, count() AS total FROM gateway_requests_v1 WHERE response_status >= 500 AND time >= toUnixTimestamp64Milli(now64(3) - INTERVAL 24 HOUR) GROUP BY path ORDER BY total DESC LIMIT 10",
  });

  console.log(result);
}

run();

```
<!-- End SDK Example Usage [usage] -->

<!-- Start Authentication [security] -->
## Authentication

### Per-Client Security Schemes

This SDK supports the following security scheme globally:

| Name      | Type | Scheme      | Environment Variable |
| --------- | ---- | ----------- | -------------------- |
| `rootKey` | http | HTTP Bearer | `UNKEY_ROOT_KEY`     |

To authenticate with the API the `rootKey` parameter must be set when initializing the SDK client instance. For example:
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.analytics.getGatewayRequests({
    query:
      "SELECT path, count() AS total FROM gateway_requests_v1 WHERE response_status >= 500 AND time >= toUnixTimestamp64Milli(now64(3) - INTERVAL 24 HOUR) GROUP BY path ORDER BY total DESC LIMIT 10",
  });

  console.log(result);
}

run();

```

### Per-Operation Security Schemes

Some operations in this SDK require the security scheme to be specified at the request level. For example:
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey();

async function run() {
  const result = await unkey.portal.createKey({
    portalSession: process.env["UNKEY_PORTAL_SESSION"] ?? "",
  }, {
    name: "Production server",
    ratelimits: [
      {
        name: "requests",
        limit: 50,
        duration: 60000,
      },
    ],
    expiresIn: 2592000000,
    permissions: [
      "documents.write",
    ],
    roles: [
      "editor",
    ],
  });

  console.log(result);
}

run();

```
<!-- End Authentication [security] -->

<!-- Start Available Resources and Operations [operations] -->
## Available Resources and Operations

<details open>
<summary>Available methods</summary>

### [Analytics](docs/sdks/analytics/README.md)

* [getGatewayRequests](docs/sdks/analytics/README.md#getgatewayrequests) - Query gateway request data
* [getRatelimits](docs/sdks/analytics/README.md#getratelimits) - Query rate limit data
* [getRuntimeLogs](docs/sdks/analytics/README.md#getruntimelogs) - Query runtime log data
* [getVerifications](docs/sdks/analytics/README.md#getverifications) - Query key verification data

### [Apis](docs/sdks/apis/README.md)

* [createApi](docs/sdks/apis/README.md#createapi) - Create API namespace
* [deleteApi](docs/sdks/apis/README.md#deleteapi) - Delete API namespace
* [getApi](docs/sdks/apis/README.md#getapi) - Get API namespace
* [listKeys](docs/sdks/apis/README.md#listkeys) - List API keys

### [Apps](docs/sdks/apps/README.md)

* [createApp](docs/sdks/apps/README.md#createapp) - Create app
* [deleteApp](docs/sdks/apps/README.md#deleteapp) - Delete app
* [getApp](docs/sdks/apps/README.md#getapp) - Get app
* [listApps](docs/sdks/apps/README.md#listapps) - List apps
* [updateApp](docs/sdks/apps/README.md#updateapp) - Update app

### [Connections](docs/sdks/connections/README.md)

* [createConnection](docs/sdks/connections/README.md#createconnection) - Create connection
* [deleteConnection](docs/sdks/connections/README.md#deleteconnection) - Delete connection
* [listConnections](docs/sdks/connections/README.md#listconnections) - List connections
* [updateConnection](docs/sdks/connections/README.md#updateconnection) - Update connection

### [Databases](docs/sdks/databases/README.md)

* [connectDatabase](docs/sdks/databases/README.md#connectdatabase) - Connect database
* [createBranch](docs/sdks/databases/README.md#createbranch) - Create database branch
* [createDatabase](docs/sdks/databases/README.md#createdatabase) - Create database
* [disconnectDatabase](docs/sdks/databases/README.md#disconnectdatabase) - Disconnect database
* [listBranches](docs/sdks/databases/README.md#listbranches) - List database branches
* [listDatabases](docs/sdks/databases/README.md#listdatabases) - List databases

### [Deployments](docs/sdks/deployments/README.md)

* [authorizeDeployment](docs/sdks/deployments/README.md#authorizedeployment) - Authorize deployment
* [cancelDeployment](docs/sdks/deployments/README.md#canceldeployment) - Cancel deployment
* [~~createDeployment~~](docs/sdks/deployments/README.md#createdeployment) - Create deployment :warning: **Deprecated**
* [getDeployment](docs/sdks/deployments/README.md#getdeployment) - Get deployment
* [listBuildLogs](docs/sdks/deployments/README.md#listbuildlogs) - List build logs
* [listDeployments](docs/sdks/deployments/README.md#listdeployments) - List deployments
* [promoteDeployment](docs/sdks/deployments/README.md#promotedeployment) - Promote deployment
* [rollbackDeployment](docs/sdks/deployments/README.md#rollbackdeployment) - Rollback deployment
* [startDeployment](docs/sdks/deployments/README.md#startdeployment) - Start deployment
* [stopDeployment](docs/sdks/deployments/README.md#stopdeployment) - Stop deployment
* [createDeploymentV3](docs/sdks/deployments/README.md#createdeploymentv3) - Create deployment

### [Domains](docs/sdks/domains/README.md)

* [createDomain](docs/sdks/domains/README.md#createdomain) - Create domain
* [deleteDomain](docs/sdks/domains/README.md#deletedomain) - Delete domain
* [getDomain](docs/sdks/domains/README.md#getdomain) - Get domain
* [listDomains](docs/sdks/domains/README.md#listdomains) - List domains
* [verifyDomain](docs/sdks/domains/README.md#verifydomain) - Verify domain

### [Environments](docs/sdks/environments/README.md)

* [getEnvironment](docs/sdks/environments/README.md#getenvironment) - Get environment
* [listEnvironmentVariables](docs/sdks/environments/README.md#listenvironmentvariables) - List environment variables
* [listEnvironments](docs/sdks/environments/README.md#listenvironments) - List environments
* [removeEnvironmentVariables](docs/sdks/environments/README.md#removeenvironmentvariables) - Remove environment variables
* [setEnvironmentVariables](docs/sdks/environments/README.md#setenvironmentvariables) - Set environment variables
* [updateSettings](docs/sdks/environments/README.md#updatesettings) - Update environment settings

### [Gateway](docs/sdks/gateway/README.md)

* [listPolicies](docs/sdks/gateway/README.md#listpolicies) - List policies
* [setPolicies](docs/sdks/gateway/README.md#setpolicies) - Set policies
* [updatePolicy](docs/sdks/gateway/README.md#updatepolicy) - Update policy

### [Github](docs/sdks/github/README.md)

* [installApp](docs/sdks/github/README.md#installapp) - Install GitHub App

### [Identities](docs/sdks/identities/README.md)

* [createIdentity](docs/sdks/identities/README.md#createidentity) - Create Identity
* [deleteIdentity](docs/sdks/identities/README.md#deleteidentity) - Delete Identity
* [getIdentity](docs/sdks/identities/README.md#getidentity) - Get Identity
* [listIdentities](docs/sdks/identities/README.md#listidentities) - List Identities
* [updateIdentity](docs/sdks/identities/README.md#updateidentity) - Update Identity

### [Integrations.Planetscale](docs/sdks/planetscale/README.md)

* [connectAccount](docs/sdks/planetscale/README.md#connectaccount) - Connect PlanetScale
* [disconnectAccount](docs/sdks/planetscale/README.md#disconnectaccount) - Disconnect PlanetScale
* [listClusterSizes](docs/sdks/planetscale/README.md#listclustersizes) - List the cluster sizes of a PlanetScale region
* [listOrganizationDatabases](docs/sdks/planetscale/README.md#listorganizationdatabases) - List the databases of a PlanetScale organization
* [listOrganizations](docs/sdks/planetscale/README.md#listorganizations) - List PlanetScale organizations
* [listRegions](docs/sdks/planetscale/README.md#listregions) - List the regions of a PlanetScale organization

### [~~Internal~~](docs/sdks/internal/README.md)

* [~~createDeployment~~](docs/sdks/internal/README.md#createdeployment) - Create deployment :warning: **Deprecated**
* [~~getDeployment~~](docs/sdks/internal/README.md#getdeployment) - Get deployment :warning: **Deprecated**

### [Keys](docs/sdks/keys/README.md)

* [addPermissions](docs/sdks/keys/README.md#addpermissions) - Add key permissions
* [addRoles](docs/sdks/keys/README.md#addroles) - Add key roles
* [createKey](docs/sdks/keys/README.md#createkey) - Create API key
* [deleteKey](docs/sdks/keys/README.md#deletekey) - Delete API keys
* [getKey](docs/sdks/keys/README.md#getkey) - Get API key
* [migrateKeys](docs/sdks/keys/README.md#migratekeys) - Migrate API key(s)
* [removePermissions](docs/sdks/keys/README.md#removepermissions) - Remove key permissions
* [removeRoles](docs/sdks/keys/README.md#removeroles) - Remove key roles
* [setPermissions](docs/sdks/keys/README.md#setpermissions) - Set key permissions
* [setRoles](docs/sdks/keys/README.md#setroles) - Set key roles
* [updateCredits](docs/sdks/keys/README.md#updatecredits) - Update key credits
* [updateKey](docs/sdks/keys/README.md#updatekey) - Update key settings
* [verifyKey](docs/sdks/keys/README.md#verifykey) - Verify API key
* [whoami](docs/sdks/keys/README.md#whoami) - Get API key by hash
* [rerollKey](docs/sdks/keys/README.md#rerollkey) - Reroll API key

### [Logs](docs/sdks/logs/README.md)

* [getApiRequestMetrics](docs/sdks/logs/README.md#getapirequestmetrics) - Get API request metrics
* [listApiRequests](docs/sdks/logs/README.md#listapirequests) - List API requests

### [Permissions](docs/sdks/permissions/README.md)

* [createPermission](docs/sdks/permissions/README.md#createpermission) - Create permission
* [createRole](docs/sdks/permissions/README.md#createrole) - Create role
* [deletePermission](docs/sdks/permissions/README.md#deletepermission) - Delete permission
* [deleteRole](docs/sdks/permissions/README.md#deleterole) - Delete role
* [getPermission](docs/sdks/permissions/README.md#getpermission) - Get permission
* [getRole](docs/sdks/permissions/README.md#getrole) - Get role
* [listPermissions](docs/sdks/permissions/README.md#listpermissions) - List permissions
* [listRoles](docs/sdks/permissions/README.md#listroles) - List roles
* [setRolePermissions](docs/sdks/permissions/README.md#setrolepermissions) - Set role permissions
* [updatePermission](docs/sdks/permissions/README.md#updatepermission) - Update permission
* [updateRole](docs/sdks/permissions/README.md#updaterole) - Update role

### [Portal](docs/sdks/portal/README.md)

* [createDomain](docs/sdks/portal/README.md#createdomain) - Create portal domain
* [createKey](docs/sdks/portal/README.md#createkey) - Create portal key
* [createPortal](docs/sdks/portal/README.md#createportal) - Create portal
* [createSession](docs/sdks/portal/README.md#createsession) - Create portal session
* [deleteDomain](docs/sdks/portal/README.md#deletedomain) - Delete portal domain
* [deleteKey](docs/sdks/portal/README.md#deletekey) - Delete portal key
* [deletePortal](docs/sdks/portal/README.md#deleteportal) - Delete portal
* [exchangeCode](docs/sdks/portal/README.md#exchangecode) - Exchange portal code
* [getDomain](docs/sdks/portal/README.md#getdomain) - Get portal domain
* [getPortal](docs/sdks/portal/README.md#getportal) - Get portal
* [getVerifications](docs/sdks/portal/README.md#getverifications) - Get portal verifications
* [listDomains](docs/sdks/portal/README.md#listdomains) - List portal domains
* [listKeys](docs/sdks/portal/README.md#listkeys) - List portal keys
* [listSessions](docs/sdks/portal/README.md#listsessions) - List portal sessions
* [rerollKey](docs/sdks/portal/README.md#rerollkey) - Reroll portal key
* [revokeSession](docs/sdks/portal/README.md#revokesession) - Revoke portal sessions
* [updatePortal](docs/sdks/portal/README.md#updateportal) - Update portal
* [verifyDomain](docs/sdks/portal/README.md#verifydomain) - Verify portal domain

### [Projects](docs/sdks/projects/README.md)

* [createProject](docs/sdks/projects/README.md#createproject) - Create project
* [deleteProject](docs/sdks/projects/README.md#deleteproject) - Delete project
* [getProject](docs/sdks/projects/README.md#getproject) - Get project
* [listProjects](docs/sdks/projects/README.md#listprojects) - List projects
* [updateProject](docs/sdks/projects/README.md#updateproject) - Update project

### [Ratelimit](docs/sdks/ratelimit/README.md)

* [createNamespace](docs/sdks/ratelimit/README.md#createnamespace) - Create ratelimit namespace
* [deleteNamespace](docs/sdks/ratelimit/README.md#deletenamespace) - Delete ratelimit namespace
* [deleteOverride](docs/sdks/ratelimit/README.md#deleteoverride) - Delete ratelimit override
* [getOverride](docs/sdks/ratelimit/README.md#getoverride) - Get ratelimit override
* [listNamespaces](docs/sdks/ratelimit/README.md#listnamespaces) - List ratelimit namespaces
* [listOverrides](docs/sdks/ratelimit/README.md#listoverrides) - List ratelimit overrides
* [setOverride](docs/sdks/ratelimit/README.md#setoverride) - Set ratelimit override
* [updateNamespace](docs/sdks/ratelimit/README.md#updatenamespace) - Update ratelimit namespace
* [limit](docs/sdks/ratelimit/README.md#limit) - Apply rate limiting
* [multiLimit](docs/sdks/ratelimit/README.md#multilimit) - Apply multiple rate limit checks

### [RootKeys](docs/sdks/rootkeys/README.md)

* [createKey](docs/sdks/rootkeys/README.md#createkey) - Create root key
* [deleteKey](docs/sdks/rootkeys/README.md#deletekey) - Delete root key
* [listKeys](docs/sdks/rootkeys/README.md#listkeys) - List root keys
* [rerollKey](docs/sdks/rootkeys/README.md#rerollkey) - Reroll root key
* [updateKey](docs/sdks/rootkeys/README.md#updatekey) - Update root key

### [Workspace](docs/sdks/workspace/README.md)

* [getFlags](docs/sdks/workspace/README.md#getflags) - Get workspace flags
* [getLimits](docs/sdks/workspace/README.md#getlimits) - Get workspace limits
* [getUsage](docs/sdks/workspace/README.md#getusage) - Get workspace usage
* [updateFlag](docs/sdks/workspace/README.md#updateflag) - Update a workspace flag

</details>
<!-- End Available Resources and Operations [operations] -->

<!-- Start Standalone functions [standalone-funcs] -->
## Standalone functions

All the methods listed above are available as standalone functions. These
functions are ideal for use in applications running in the browser, serverless
runtimes or other environments where application bundle size is a primary
concern. When using a bundler to build your application, all unused
functionality will be either excluded from the final bundle or tree-shaken away.

To read more about standalone functions, check [FUNCTIONS.md](./FUNCTIONS.md).

<details>

<summary>Available standalone functions</summary>

- [`analyticsGetGatewayRequests`](docs/sdks/analytics/README.md#getgatewayrequests) - Query gateway request data
- [`analyticsGetRatelimits`](docs/sdks/analytics/README.md#getratelimits) - Query rate limit data
- [`analyticsGetRuntimeLogs`](docs/sdks/analytics/README.md#getruntimelogs) - Query runtime log data
- [`analyticsGetVerifications`](docs/sdks/analytics/README.md#getverifications) - Query key verification data
- [`apisCreateApi`](docs/sdks/apis/README.md#createapi) - Create API namespace
- [`apisDeleteApi`](docs/sdks/apis/README.md#deleteapi) - Delete API namespace
- [`apisGetApi`](docs/sdks/apis/README.md#getapi) - Get API namespace
- [`apisListKeys`](docs/sdks/apis/README.md#listkeys) - List API keys
- [`appsCreateApp`](docs/sdks/apps/README.md#createapp) - Create app
- [`appsDeleteApp`](docs/sdks/apps/README.md#deleteapp) - Delete app
- [`appsGetApp`](docs/sdks/apps/README.md#getapp) - Get app
- [`appsListApps`](docs/sdks/apps/README.md#listapps) - List apps
- [`appsUpdateApp`](docs/sdks/apps/README.md#updateapp) - Update app
- [`connectionsCreateConnection`](docs/sdks/connections/README.md#createconnection) - Create connection
- [`connectionsDeleteConnection`](docs/sdks/connections/README.md#deleteconnection) - Delete connection
- [`connectionsListConnections`](docs/sdks/connections/README.md#listconnections) - List connections
- [`connectionsUpdateConnection`](docs/sdks/connections/README.md#updateconnection) - Update connection
- [`databasesConnectDatabase`](docs/sdks/databases/README.md#connectdatabase) - Connect database
- [`databasesCreateBranch`](docs/sdks/databases/README.md#createbranch) - Create database branch
- [`databasesCreateDatabase`](docs/sdks/databases/README.md#createdatabase) - Create database
- [`databasesDisconnectDatabase`](docs/sdks/databases/README.md#disconnectdatabase) - Disconnect database
- [`databasesListBranches`](docs/sdks/databases/README.md#listbranches) - List database branches
- [`databasesListDatabases`](docs/sdks/databases/README.md#listdatabases) - List databases
- [`deploymentsAuthorizeDeployment`](docs/sdks/deployments/README.md#authorizedeployment) - Authorize deployment
- [`deploymentsCancelDeployment`](docs/sdks/deployments/README.md#canceldeployment) - Cancel deployment
- [`deploymentsCreateDeploymentV3`](docs/sdks/deployments/README.md#createdeploymentv3) - Create deployment
- [`deploymentsGetDeployment`](docs/sdks/deployments/README.md#getdeployment) - Get deployment
- [`deploymentsListBuildLogs`](docs/sdks/deployments/README.md#listbuildlogs) - List build logs
- [`deploymentsListDeployments`](docs/sdks/deployments/README.md#listdeployments) - List deployments
- [`deploymentsPromoteDeployment`](docs/sdks/deployments/README.md#promotedeployment) - Promote deployment
- [`deploymentsRollbackDeployment`](docs/sdks/deployments/README.md#rollbackdeployment) - Rollback deployment
- [`deploymentsStartDeployment`](docs/sdks/deployments/README.md#startdeployment) - Start deployment
- [`deploymentsStopDeployment`](docs/sdks/deployments/README.md#stopdeployment) - Stop deployment
- [`domainsCreateDomain`](docs/sdks/domains/README.md#createdomain) - Create domain
- [`domainsDeleteDomain`](docs/sdks/domains/README.md#deletedomain) - Delete domain
- [`domainsGetDomain`](docs/sdks/domains/README.md#getdomain) - Get domain
- [`domainsListDomains`](docs/sdks/domains/README.md#listdomains) - List domains
- [`domainsVerifyDomain`](docs/sdks/domains/README.md#verifydomain) - Verify domain
- [`environmentsGetEnvironment`](docs/sdks/environments/README.md#getenvironment) - Get environment
- [`environmentsListEnvironments`](docs/sdks/environments/README.md#listenvironments) - List environments
- [`environmentsListEnvironmentVariables`](docs/sdks/environments/README.md#listenvironmentvariables) - List environment variables
- [`environmentsRemoveEnvironmentVariables`](docs/sdks/environments/README.md#removeenvironmentvariables) - Remove environment variables
- [`environmentsSetEnvironmentVariables`](docs/sdks/environments/README.md#setenvironmentvariables) - Set environment variables
- [`environmentsUpdateSettings`](docs/sdks/environments/README.md#updatesettings) - Update environment settings
- [`gatewayListPolicies`](docs/sdks/gateway/README.md#listpolicies) - List policies
- [`gatewaySetPolicies`](docs/sdks/gateway/README.md#setpolicies) - Set policies
- [`gatewayUpdatePolicy`](docs/sdks/gateway/README.md#updatepolicy) - Update policy
- [`githubInstallApp`](docs/sdks/github/README.md#installapp) - Install GitHub App
- [`identitiesCreateIdentity`](docs/sdks/identities/README.md#createidentity) - Create Identity
- [`identitiesDeleteIdentity`](docs/sdks/identities/README.md#deleteidentity) - Delete Identity
- [`identitiesGetIdentity`](docs/sdks/identities/README.md#getidentity) - Get Identity
- [`identitiesListIdentities`](docs/sdks/identities/README.md#listidentities) - List Identities
- [`identitiesUpdateIdentity`](docs/sdks/identities/README.md#updateidentity) - Update Identity
- [`integrationsPlanetscaleConnectAccount`](docs/sdks/planetscale/README.md#connectaccount) - Connect PlanetScale
- [`integrationsPlanetscaleDisconnectAccount`](docs/sdks/planetscale/README.md#disconnectaccount) - Disconnect PlanetScale
- [`integrationsPlanetscaleListClusterSizes`](docs/sdks/planetscale/README.md#listclustersizes) - List the cluster sizes of a PlanetScale region
- [`integrationsPlanetscaleListOrganizationDatabases`](docs/sdks/planetscale/README.md#listorganizationdatabases) - List the databases of a PlanetScale organization
- [`integrationsPlanetscaleListOrganizations`](docs/sdks/planetscale/README.md#listorganizations) - List PlanetScale organizations
- [`integrationsPlanetscaleListRegions`](docs/sdks/planetscale/README.md#listregions) - List the regions of a PlanetScale organization
- [`keysAddPermissions`](docs/sdks/keys/README.md#addpermissions) - Add key permissions
- [`keysAddRoles`](docs/sdks/keys/README.md#addroles) - Add key roles
- [`keysCreateKey`](docs/sdks/keys/README.md#createkey) - Create API key
- [`keysDeleteKey`](docs/sdks/keys/README.md#deletekey) - Delete API keys
- [`keysGetKey`](docs/sdks/keys/README.md#getkey) - Get API key
- [`keysMigrateKeys`](docs/sdks/keys/README.md#migratekeys) - Migrate API key(s)
- [`keysRemovePermissions`](docs/sdks/keys/README.md#removepermissions) - Remove key permissions
- [`keysRemoveRoles`](docs/sdks/keys/README.md#removeroles) - Remove key roles
- [`keysRerollKey`](docs/sdks/keys/README.md#rerollkey) - Reroll API key
- [`keysSetPermissions`](docs/sdks/keys/README.md#setpermissions) - Set key permissions
- [`keysSetRoles`](docs/sdks/keys/README.md#setroles) - Set key roles
- [`keysUpdateCredits`](docs/sdks/keys/README.md#updatecredits) - Update key credits
- [`keysUpdateKey`](docs/sdks/keys/README.md#updatekey) - Update key settings
- [`keysVerifyKey`](docs/sdks/keys/README.md#verifykey) - Verify API key
- [`keysWhoami`](docs/sdks/keys/README.md#whoami) - Get API key by hash
- [`logsGetApiRequestMetrics`](docs/sdks/logs/README.md#getapirequestmetrics) - Get API request metrics
- [`logsListApiRequests`](docs/sdks/logs/README.md#listapirequests) - List API requests
- [`permissionsCreatePermission`](docs/sdks/permissions/README.md#createpermission) - Create permission
- [`permissionsCreateRole`](docs/sdks/permissions/README.md#createrole) - Create role
- [`permissionsDeletePermission`](docs/sdks/permissions/README.md#deletepermission) - Delete permission
- [`permissionsDeleteRole`](docs/sdks/permissions/README.md#deleterole) - Delete role
- [`permissionsGetPermission`](docs/sdks/permissions/README.md#getpermission) - Get permission
- [`permissionsGetRole`](docs/sdks/permissions/README.md#getrole) - Get role
- [`permissionsListPermissions`](docs/sdks/permissions/README.md#listpermissions) - List permissions
- [`permissionsListRoles`](docs/sdks/permissions/README.md#listroles) - List roles
- [`permissionsSetRolePermissions`](docs/sdks/permissions/README.md#setrolepermissions) - Set role permissions
- [`permissionsUpdatePermission`](docs/sdks/permissions/README.md#updatepermission) - Update permission
- [`permissionsUpdateRole`](docs/sdks/permissions/README.md#updaterole) - Update role
- [`portalCreateDomain`](docs/sdks/portal/README.md#createdomain) - Create portal domain
- [`portalCreateKey`](docs/sdks/portal/README.md#createkey) - Create portal key
- [`portalCreatePortal`](docs/sdks/portal/README.md#createportal) - Create portal
- [`portalCreateSession`](docs/sdks/portal/README.md#createsession) - Create portal session
- [`portalDeleteDomain`](docs/sdks/portal/README.md#deletedomain) - Delete portal domain
- [`portalDeleteKey`](docs/sdks/portal/README.md#deletekey) - Delete portal key
- [`portalDeletePortal`](docs/sdks/portal/README.md#deleteportal) - Delete portal
- [`portalExchangeCode`](docs/sdks/portal/README.md#exchangecode) - Exchange portal code
- [`portalGetDomain`](docs/sdks/portal/README.md#getdomain) - Get portal domain
- [`portalGetPortal`](docs/sdks/portal/README.md#getportal) - Get portal
- [`portalGetVerifications`](docs/sdks/portal/README.md#getverifications) - Get portal verifications
- [`portalListDomains`](docs/sdks/portal/README.md#listdomains) - List portal domains
- [`portalListKeys`](docs/sdks/portal/README.md#listkeys) - List portal keys
- [`portalListSessions`](docs/sdks/portal/README.md#listsessions) - List portal sessions
- [`portalRerollKey`](docs/sdks/portal/README.md#rerollkey) - Reroll portal key
- [`portalRevokeSession`](docs/sdks/portal/README.md#revokesession) - Revoke portal sessions
- [`portalUpdatePortal`](docs/sdks/portal/README.md#updateportal) - Update portal
- [`portalVerifyDomain`](docs/sdks/portal/README.md#verifydomain) - Verify portal domain
- [`projectsCreateProject`](docs/sdks/projects/README.md#createproject) - Create project
- [`projectsDeleteProject`](docs/sdks/projects/README.md#deleteproject) - Delete project
- [`projectsGetProject`](docs/sdks/projects/README.md#getproject) - Get project
- [`projectsListProjects`](docs/sdks/projects/README.md#listprojects) - List projects
- [`projectsUpdateProject`](docs/sdks/projects/README.md#updateproject) - Update project
- [`ratelimitCreateNamespace`](docs/sdks/ratelimit/README.md#createnamespace) - Create ratelimit namespace
- [`ratelimitDeleteNamespace`](docs/sdks/ratelimit/README.md#deletenamespace) - Delete ratelimit namespace
- [`ratelimitDeleteOverride`](docs/sdks/ratelimit/README.md#deleteoverride) - Delete ratelimit override
- [`ratelimitGetOverride`](docs/sdks/ratelimit/README.md#getoverride) - Get ratelimit override
- [`ratelimitLimit`](docs/sdks/ratelimit/README.md#limit) - Apply rate limiting
- [`ratelimitListNamespaces`](docs/sdks/ratelimit/README.md#listnamespaces) - List ratelimit namespaces
- [`ratelimitListOverrides`](docs/sdks/ratelimit/README.md#listoverrides) - List ratelimit overrides
- [`ratelimitMultiLimit`](docs/sdks/ratelimit/README.md#multilimit) - Apply multiple rate limit checks
- [`ratelimitSetOverride`](docs/sdks/ratelimit/README.md#setoverride) - Set ratelimit override
- [`ratelimitUpdateNamespace`](docs/sdks/ratelimit/README.md#updatenamespace) - Update ratelimit namespace
- [`rootKeysCreateKey`](docs/sdks/rootkeys/README.md#createkey) - Create root key
- [`rootKeysDeleteKey`](docs/sdks/rootkeys/README.md#deletekey) - Delete root key
- [`rootKeysListKeys`](docs/sdks/rootkeys/README.md#listkeys) - List root keys
- [`rootKeysRerollKey`](docs/sdks/rootkeys/README.md#rerollkey) - Reroll root key
- [`rootKeysUpdateKey`](docs/sdks/rootkeys/README.md#updatekey) - Update root key
- [`workspaceGetFlags`](docs/sdks/workspace/README.md#getflags) - Get workspace flags
- [`workspaceGetLimits`](docs/sdks/workspace/README.md#getlimits) - Get workspace limits
- [`workspaceGetUsage`](docs/sdks/workspace/README.md#getusage) - Get workspace usage
- [`workspaceUpdateFlag`](docs/sdks/workspace/README.md#updateflag) - Update a workspace flag
- ~~[`deploymentsCreateDeployment`](docs/sdks/deployments/README.md#createdeployment)~~ - Create deployment :warning: **Deprecated**
- ~~[`internalCreateDeployment`](docs/sdks/internal/README.md#createdeployment)~~ - Create deployment :warning: **Deprecated**
- ~~[`internalGetDeployment`](docs/sdks/internal/README.md#getdeployment)~~ - Get deployment :warning: **Deprecated**

</details>
<!-- End Standalone functions [standalone-funcs] -->

<!-- Start Pagination [pagination] -->
## Pagination

Some of the endpoints in this SDK support pagination. To use pagination, you
make your SDK calls as usual, but the returned response object will also be an
async iterable that can be consumed using the [`for await...of`][for-await-of]
syntax.

[for-await-of]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for-await...of

Here's an example of one such pagination call:

```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.apis.listKeys({
    apiId: "api_1234abcd",
    cursor: "key_1234abcd",
    externalId: "user_1234abcd",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End Pagination [pagination] -->

<!-- Start Retries [retries] -->
## Retries

Some of the endpoints in this SDK support retries.  If you use the SDK without any configuration, it will fall back to the default retry strategy provided by the API.  However, the default retry strategy can be overridden on a per-operation basis, or across the entire SDK.

To change the default retry strategy for a single API call, simply provide a retryConfig object to the call:
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.analytics.getGatewayRequests({
    query:
      "SELECT path, count() AS total FROM gateway_requests_v1 WHERE response_status >= 500 AND time >= toUnixTimestamp64Milli(now64(3) - INTERVAL 24 HOUR) GROUP BY path ORDER BY total DESC LIMIT 10",
  }, {
    retries: {
      strategy: "backoff",
      backoff: {
        initialInterval: 1,
        maxInterval: 50,
        exponent: 1.1,
        maxElapsedTime: 100,
      },
      retryConnectionErrors: false,
    },
  });

  console.log(result);
}

run();

```

If you'd like to override the default retry strategy for all operations that support retries, you can provide a retryConfig at SDK initialization:
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  retryConfig: {
    strategy: "backoff",
    backoff: {
      initialInterval: 1,
      maxInterval: 50,
      exponent: 1.1,
      maxElapsedTime: 100,
    },
    retryConnectionErrors: false,
  },
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.analytics.getGatewayRequests({
    query:
      "SELECT path, count() AS total FROM gateway_requests_v1 WHERE response_status >= 500 AND time >= toUnixTimestamp64Milli(now64(3) - INTERVAL 24 HOUR) GROUP BY path ORDER BY total DESC LIMIT 10",
  });

  console.log(result);
}

run();

```
<!-- End Retries [retries] -->

<!-- Start Error Handling [errors] -->
## Error Handling

[`UnkeyError`](./src/models/errors/unkeyerror.ts) is the base class for all HTTP error responses. It has the following properties:

| Property            | Type       | Description                                                                             |
| ------------------- | ---------- | --------------------------------------------------------------------------------------- |
| `error.message`     | `string`   | Error message                                                                           |
| `error.statusCode`  | `number`   | HTTP response status code eg `404`                                                      |
| `error.headers`     | `Headers`  | HTTP response headers                                                                   |
| `error.body`        | `string`   | HTTP body. Can be empty string if no body is returned.                                  |
| `error.rawResponse` | `Response` | Raw HTTP response                                                                       |
| `error.data$`       |            | Optional. Some errors may contain structured data. [See Error Classes](#error-classes). |

### Example
```typescript
import { Unkey } from "@unkey/api";
import * as errors from "@unkey/api/models/errors";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  try {
    const result = await unkey.analytics.getGatewayRequests({
      query:
        "SELECT path, count() AS total FROM gateway_requests_v1 WHERE response_status >= 500 AND time >= toUnixTimestamp64Milli(now64(3) - INTERVAL 24 HOUR) GROUP BY path ORDER BY total DESC LIMIT 10",
    });

    console.log(result);
  } catch (error) {
    // The base class for HTTP error responses
    if (error instanceof errors.UnkeyError) {
      console.log(error.message);
      console.log(error.statusCode);
      console.log(error.body);
      console.log(error.headers);

      // Depending on the method different errors may be thrown
      if (error instanceof errors.BadRequestErrorResponse) {
        console.log(error.data$.meta); // components.Meta
        console.log(error.data$.error); // components.BadRequestErrorDetails
      }
    }
  }
}

run();

```

### Error Classes
**Primary errors:**
* [`UnkeyError`](./src/models/errors/unkeyerror.ts): The base class for HTTP error responses.
  * [`BadRequestErrorResponse`](./src/models/errors/badrequesterrorresponse.ts): Error response for invalid requests that cannot be processed due to client-side errors. This typically occurs when request parameters are missing, malformed, or fail validation rules. The response includes detailed information about the specific errors in the request, including the location of each error and suggestions for fixing it. When receiving this error, check the 'errors' array in the response for specific validation issues that need to be addressed before retrying. Status code `400`.
  * [`UnauthorizedErrorResponse`](./src/models/errors/unauthorizederrorresponse.ts): Error response when authentication has failed or credentials are missing. This occurs when: - No authentication token is provided in the request - The provided token is invalid, expired, or malformed - The token format doesn't match expected patterns  To resolve this error, ensure you're including a valid root key in the Authorization header. Status code `401`.
  * [`InternalServerErrorResponse`](./src/models/errors/internalservererrorresponse.ts): Error response when an unexpected error occurs on the server. This indicates a problem with Unkey's systems rather than your request.  When you encounter this error: - The request ID in the response can help Unkey support investigate the issue - The error is likely temporary and retrying may succeed - If the error persists, contact Unkey support with the request ID. Status code `500`.
  * [`TooManyRequestsErrorResponse`](./src/models/errors/toomanyrequestserrorresponse.ts): Error response when the client has sent too many requests in a given time period. This occurs when you've exceeded a rate limit or quota for the resource you're accessing.  The rate limit resets automatically after the time window expires. To avoid this error: - Implement exponential backoff when retrying requests - Cache results where appropriate to reduce request frequency - Check the error detail message for specific quota information - Contact support if you need a higher quota for your use case. Status code `429`. *
  * [`ForbiddenErrorResponse`](./src/models/errors/forbiddenerrorresponse.ts): Error response when the provided credentials are valid but lack sufficient permissions for the requested operation. This occurs when: - The root key doesn't have the required permissions for this endpoint - The operation requires elevated privileges that the current key lacks - Access to the requested resource is restricted based on workspace settings  To resolve this error, ensure your root key has the necessary permissions or contact your workspace administrator. Status code `403`. *
  * [`NotFoundErrorResponse`](./src/models/errors/notfounderrorresponse.ts): Error response when the requested resource cannot be found. This occurs when: - The specified resource ID doesn't exist in your workspace - The resource has been deleted or moved - The resource exists but is not accessible with current permissions  To resolve this error, verify the resource ID is correct and that you have access to it. Status code `404`. *

<details><summary>Less common errors (11)</summary>

<br />

**Network errors:**
* [`ConnectionError`](./src/models/errors/httpclienterrors.ts): HTTP client was unable to make a request to a server.
* [`RequestTimeoutError`](./src/models/errors/httpclienterrors.ts): HTTP request timed out due to an AbortSignal signal.
* [`RequestAbortedError`](./src/models/errors/httpclienterrors.ts): HTTP request was aborted by the client.
* [`InvalidRequestError`](./src/models/errors/httpclienterrors.ts): Any input used to create a request is invalid.
* [`UnexpectedClientError`](./src/models/errors/httpclienterrors.ts): Unrecognised or unexpected error.


**Inherit from [`UnkeyError`](./src/models/errors/unkeyerror.ts)**:
* [`PreconditionFailedErrorResponse`](./src/models/errors/preconditionfailederrorresponse.ts): Error response when one or more conditions specified in the request headers are not met. This typically occurs when: - Using conditional requests with If-Match or If-None-Match headers - The resource version doesn't match the expected value - Optimistic concurrency control detects a conflict  To resolve this error, fetch the latest version of the resource and retry with updated conditions. Status code `412`. Applicable to 31 of 132 methods.*
* [`ConflictErrorResponse`](./src/models/errors/conflicterrorresponse.ts): Error response when the request conflicts with the current state of the resource. This occurs when: - Attempting to create a resource that already exists - Modifying a resource that has been changed by another operation - Violating unique constraints or business rules  To resolve this error, check the current state of the resource and adjust your request accordingly. Status code `409`. Applicable to 20 of 132 methods.*
* [`ServiceUnavailableErrorResponse`](./src/models/errors/serviceunavailableerrorresponse.ts): Error response when a required service is temporarily unavailable. This indicates that the service exists but cannot be reached or is not responding.  When you encounter this error: - The service is likely experiencing temporary issues - Retrying the request after a short delay may succeed - If the error persists, the service may be undergoing maintenance - Contact Unkey support if the issue continues. Status code `503`. Applicable to 17 of 132 methods.*
* [`UnprocessableEntityErrorResponse`](./src/models/errors/unprocessableentityerrorresponse.ts): Error response when the request is syntactically valid but cannot be processed due to semantic constraints or resource limitations. This occurs when: - A query exceeds execution time limits - A query uses more memory than allowed - A query scans too many rows - A query result exceeds size limits  The request syntax is correct, but the operation cannot be completed due to business rules or resource constraints. Review the error details for specific limitations and adjust your request accordingly. Status code `422`. Applicable to 7 of 132 methods.*
* [`GoneErrorResponse`](./src/models/errors/goneerrorresponse.ts): Error response when the requested resource has been soft-deleted and is no longer available. This occurs when: - The resource has been marked as deleted but still exists in the database - The resource is intentionally unavailable but could potentially be restored - The resource cannot be restored through the API or dashboard  To resolve this error, contact support if you need the resource restored. Status code `410`. Applicable to 2 of 132 methods.*
* [`ResponseValidationError`](./src/models/errors/responsevalidationerror.ts): Type mismatch between the data returned from the server and the structure expected by the SDK. See `error.rawValue` for the raw value and `error.pretty()` for a nicely formatted multi-line string.

</details>

\* Check [the method documentation](#available-resources-and-operations) to see if the error is applicable.
<!-- End Error Handling [errors] -->

<!-- Start Server Selection [server] -->
## Server Selection

### Override Server URL Per-Client

The default server can be overridden globally by passing a URL to the `serverURL: string` optional parameter when initializing the SDK client instance. For example:
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  serverURL: "https://api.unkey.com",
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.analytics.getGatewayRequests({
    query:
      "SELECT path, count() AS total FROM gateway_requests_v1 WHERE response_status >= 500 AND time >= toUnixTimestamp64Milli(now64(3) - INTERVAL 24 HOUR) GROUP BY path ORDER BY total DESC LIMIT 10",
  });

  console.log(result);
}

run();

```
<!-- End Server Selection [server] -->

<!-- Start Custom HTTP Client [http-client] -->
## Custom HTTP Client

The TypeScript SDK makes API calls using an `HTTPClient` that wraps the native
[Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API). This
client is a thin wrapper around `fetch` and provides the ability to attach hooks
around the request lifecycle that can be used to modify the request or handle
errors and response.

The `HTTPClient` constructor takes an optional `fetcher` argument that can be
used to integrate a third-party HTTP client or when writing tests to mock out
the HTTP client and feed in fixtures.

The following example shows how to:
- route requests through a proxy server using [undici](https://www.npmjs.com/package/undici)'s ProxyAgent
- use the `"beforeRequest"` hook to add a custom header and a timeout to requests
- use the `"requestError"` hook to log errors

```typescript
import { Unkey } from "@unkey/api";
import { ProxyAgent } from "undici";
import { HTTPClient } from "@unkey/api/lib/http";

const dispatcher = new ProxyAgent("http://proxy.example.com:8080");

const httpClient = new HTTPClient({
  // 'fetcher' takes a function that has the same signature as native 'fetch'.
  fetcher: (input, init) =>
    // 'dispatcher' is specific to undici and not part of the standard Fetch API.
    fetch(input, { ...init, dispatcher } as RequestInit),
});

httpClient.addHook("beforeRequest", (request) => {
  const nextRequest = new Request(request, {
    signal: request.signal || AbortSignal.timeout(5000)
  });

  nextRequest.headers.set("x-custom-header", "custom value");

  return nextRequest;
});

httpClient.addHook("requestError", (error, request) => {
  console.group("Request Error");
  console.log("Reason:", `${error}`);
  console.log("Endpoint:", `${request.method} ${request.url}`);
  console.groupEnd();
});

const sdk = new Unkey({ httpClient: httpClient });
```
<!-- End Custom HTTP Client [http-client] -->

<!-- Start Debugging [debug] -->
## Debugging

You can setup your SDK to emit debug logs for SDK requests and responses.

You can pass a logger that matches `console`'s interface as an SDK option.

> [!WARNING]
> Beware that debug logging will reveal secrets, like API tokens in headers, in log messages printed to a console or files. It's recommended to use this feature only during local development and not in production.

```typescript
import { Unkey } from "@unkey/api";

const sdk = new Unkey({ debugLogger: console });
```

You can also enable a default debug logger by setting an environment variable `UNKEY_DEBUG` to `true`, `1`, `yes` or `on` (case-insensitive). Any other value leaves it off.
<!-- End Debugging [debug] -->

<!-- Placeholder for Future Speakeasy SDK Sections -->

# Development

## Maturity

This SDK is in beta, and there may be breaking changes between versions without a major version update. Therefore, we recommend pinning usage
to a specific package version. This way, you can install the same version each time without breaking changes unless you are intentionally
looking for the latest version.

## Contributions

While we value open-source contributions to this SDK, this library is generated programmatically. Any manual changes added to internal files will be overwritten on the next generation.
We look forward to hearing your feedback. Feel free to open a PR or an issue with a proof of concept and we'll do our best to include it in a future release.

### SDK Created by [Speakeasy](https://www.speakeasy.com/?utm_source=@unkey/api&utm_campaign=typescript)
