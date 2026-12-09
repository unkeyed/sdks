# Integrations.Planetscale

## Overview

### Available Operations

* [connectAccount](#connectaccount) - Connect PlanetScale
* [disconnectAccount](#disconnectaccount) - Disconnect PlanetScale
* [listClusterSizes](#listclustersizes) - List the cluster sizes of a PlanetScale region
* [listOrganizationDatabases](#listorganizationdatabases) - List the databases of a PlanetScale organization
* [listOrganizations](#listorganizations) - List PlanetScale organizations
* [listRegions](#listregions) - List the regions of a PlanetScale organization

## connectAccount

Start connecting a PlanetScale account to your workspace. Returns a PlanetScale authorize URL: open it in a browser and give Unkey access to an organization. After that PlanetScale returns to Unkey, which connects the account to the workspace.

The person who opens the URL must be signed in to Unkey. The connection is workspace-wide and the request takes no parameters. After the connect, add a database to a project with `databases.connectDatabase` or `databases.createDatabase`.

Send the request again to reconnect a workspace whose PlanetScale access was revoked.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have the following permission:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#write`

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.connectAccount" method="post" path="/v2/integrations/planetscale.connectAccount" example="success" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.connectAccount();

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleConnectAccount } from "@unkey/api/funcs/integrationsPlanetscaleConnectAccount.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleConnectAccount(unkey);
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleConnectAccount failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2IntegrationsPlanetscaleConnectAccountResponseBody](../../models/components/v2integrationsplanetscaleconnectaccountresponsebody.md)\>**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/json                    |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## disconnectAccount

Disconnect PlanetScale from your workspace. The request takes no parameters. Your databases stay in PlanetScale.

The response comes at once, and Unkey does the disconnect after it, usually within seconds. It removes every database from every project of the workspace:
- It deletes all connections of environments to those databases.
- It deletes, in PlanetScale, the credentials that deployments have for those databases. A deployment that runs loses its access to the database.
- It removes the databases and the PlanetScale account, and revokes its access to PlanetScale.

Until then, `databases.listDatabases` still returns the databases. Unkey retries a failed delete on its own.

If Unkey has lost its access to PlanetScale while deployments have credentials, it cannot delete them, and you get a `412`. Connect PlanetScale again, then send the request again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#delete` (any PlanetScale account of the workspace)
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#delete` (the connected account)

Replace `<workspace_id>` with the authenticated workspace ID. A key that cannot read the account gets a `404`, as if no account were connected.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.disconnectAccount" method="post" path="/v2/integrations/planetscale.disconnectAccount" example="disconnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.disconnectAccount();

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleDisconnectAccount } from "@unkey/api/funcs/integrationsPlanetscaleDisconnectAccount.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleDisconnectAccount(unkey);
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleDisconnectAccount failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2IntegrationsPlanetscaleDisconnectAccountResponseBody](../../models/components/v2integrationsplanetscaledisconnectaccountresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## listClusterSizes

List the cluster sizes and prices for an engine in an AWS region. Pass `size` as `cluster.size` to `databases.createDatabase` or `databases.createBranch`. A size with `development` set to `true` is for `databases.createBranch` only.

`monthlyPrice` is PlanetScale's monthly list price in USD by cluster type, not a quote. A missing key means no published price for that cluster type. Development sizes have no `monthlyPrice` here, but a development branch can still cost money.

Needs a connected PlanetScale account.

**Required Permissions**

One of:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read`
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read`

Without one you get a `404`.


### Example Usage: notConnected

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="notConnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listClusterSizes({
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListClusterSizes } from "@unkey/api/funcs/integrationsPlanetscaleListClusterSizes.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListClusterSizes(unkey, {
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListClusterSizes failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="planetscaleRateLimited" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listClusterSizes({
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListClusterSizes } from "@unkey/api/funcs/integrationsPlanetscaleListClusterSizes.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListClusterSizes(unkey, {
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListClusterSizes failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="planetscaleUnavailable" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listClusterSizes({
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListClusterSizes } from "@unkey/api/funcs/integrationsPlanetscaleListClusterSizes.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListClusterSizes(unkey, {
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListClusterSizes failed:", res.error);
  }
}

run();
```
### Example Usage: postgres

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="postgres" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listClusterSizes({
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListClusterSizes } from "@unkey/api/funcs/integrationsPlanetscaleListClusterSizes.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListClusterSizes(unkey, {
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListClusterSizes failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listClusterSizes({
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListClusterSizes } from "@unkey/api/funcs/integrationsPlanetscaleListClusterSizes.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListClusterSizes(unkey, {
    organization: "acme",
    engine: "postgresql",
    region: "us-east",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListClusterSizes failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2IntegrationsPlanetscaleListClusterSizesRequestBody](../../models/components/v2integrationsplanetscalelistclustersizesrequestbody.md)                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2IntegrationsPlanetscaleListClusterSizesResponseBody](../../models/components/v2integrationsplanetscalelistclustersizesresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## listOrganizationDatabases

List the databases of a PlanetScale organization that the connected PlanetScale account can see.

Use it to find the database to pass to `databases.connectDatabase`. Get the organization from `integrations.planetscale.listOrganizations`.

The databases come from PlanetScale at the time of the request. Nothing is cached. Results are paginated; when `hasMore` is true, pass the returned `cursor` to fetch the next page.

**Important**: the workspace must have a PlanetScale account connected. Without one you get a `404`. If PlanetScale refuses the connection, you get a `412` and must connect PlanetScale again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read` (any PlanetScale account of the workspace)
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read` (the connected account)

Replace `<workspace_id>` with the authenticated workspace ID. A key that cannot read the account gets a `404`, as if no account were connected.


### Example Usage: databases

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="databases" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: firstPage

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="firstPage" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: notConnected

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="notConnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: paginated

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="paginated" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
    limit: 20,
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
    limit: 20,
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="planetscaleRateLimited" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="planetscaleUnavailable" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizationDatabases({
    organization: "acme",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizationDatabases } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizationDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizationDatabases(unkey, {
    organization: "acme",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizationDatabases failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody](../../models/components/v2integrationsplanetscalelistorganizationdatabasesrequestbody.md)           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.IntegrationsPlanetscaleListOrganizationDatabasesResponse](../../models/operations/integrationsplanetscalelistorganizationdatabasesresponse.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## listOrganizations

List the PlanetScale organizations that the connected PlanetScale account can see. The list has every organization the PlanetScale user belongs to, also the ones they did not share with Unkey. `integrations.planetscale.listOrganizationDatabases` answers `403` for an organization that is not shared.

Use it to get the `organization` name for `databases.connectDatabase` and `databases.createDatabase` when no database is connected yet. Then every database in `databases.listDatabases` has it.

The organizations come from PlanetScale at the time of the request. Nothing is cached. Results are paginated; when `hasMore` is true, pass the returned `cursor` to fetch the next page.

**Important**: the workspace must have a PlanetScale account connected. Without one you get a `404`. If PlanetScale refuses the connection, you get a `412` and must connect PlanetScale again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read` (any PlanetScale account of the workspace)
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read` (the connected account)

Replace `<workspace_id>` with the authenticated workspace ID. A key that cannot read the account gets a `404`, as if no account were connected.


### Example Usage: firstPage

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="firstPage" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({});

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {});
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```
### Example Usage: notConnected

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="notConnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```
### Example Usage: organizations

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="organizations" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```
### Example Usage: paginated

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="paginated" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({
    limit: 20,
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {
    limit: 20,
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="planetscaleRateLimited" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="planetscaleUnavailable" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listOrganizations({
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListOrganizations } from "@unkey/api/funcs/integrationsPlanetscaleListOrganizations.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListOrganizations(unkey, {
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("integrationsPlanetscaleListOrganizations failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2IntegrationsPlanetscaleListOrganizationsRequestBody](../../models/components/v2integrationsplanetscalelistorganizationsrequestbody.md)                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.IntegrationsPlanetscaleListOrganizationsResponse](../../models/operations/integrationsplanetscalelistorganizationsresponse.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## listRegions

List the AWS regions of a PlanetScale organization. Pass `slug` as `region` to `databases.createDatabase` and `integrations.planetscale.listClusterSizes`.

Needs a connected PlanetScale account.

**Required Permissions**

One of:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read`
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read`

Without one you get a `404`.


### Example Usage: notConnected

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="notConnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listRegions({
    organization: "acme",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListRegions } from "@unkey/api/funcs/integrationsPlanetscaleListRegions.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListRegions(unkey, {
    organization: "acme",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListRegions failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="planetscaleRateLimited" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listRegions({
    organization: "acme",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListRegions } from "@unkey/api/funcs/integrationsPlanetscaleListRegions.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListRegions(unkey, {
    organization: "acme",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListRegions failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="planetscaleUnavailable" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listRegions({
    organization: "acme",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListRegions } from "@unkey/api/funcs/integrationsPlanetscaleListRegions.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListRegions(unkey, {
    organization: "acme",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListRegions failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listRegions({
    organization: "acme",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListRegions } from "@unkey/api/funcs/integrationsPlanetscaleListRegions.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListRegions(unkey, {
    organization: "acme",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListRegions failed:", res.error);
  }
}

run();
```
### Example Usage: regions

<!-- UsageSnippet language="typescript" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="regions" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.integrations.planetscale.listRegions({
    organization: "acme",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { integrationsPlanetscaleListRegions } from "@unkey/api/funcs/integrationsPlanetscaleListRegions.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await integrationsPlanetscaleListRegions(unkey, {
    organization: "acme",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("integrationsPlanetscaleListRegions failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2IntegrationsPlanetscaleListRegionsRequestBody](../../models/components/v2integrationsplanetscalelistregionsrequestbody.md)                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2IntegrationsPlanetscaleListRegionsResponseBody](../../models/components/v2integrationsplanetscalelistregionsresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |