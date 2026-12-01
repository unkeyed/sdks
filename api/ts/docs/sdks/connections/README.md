# Connections

## Overview

Operations on the connections of an environment to a resource

### Available Operations

* [createConnection](#createconnection) - Create connection
* [deleteConnection](#deleteconnection) - Delete connection
* [listConnections](#listconnections) - List connections
* [updateConnection](#updateconnection) - Update connection

## createConnection

Connect an environment to a resource, and set what the connection gives the deployments of the environment. `config` has one member, named after the type of the resource. `app` and `environment` take an id or a slug.

An environment has one connection to each resource. If the connection exists, you get a `409`. Change its config with `connections.updateConnection`.

Deployments that run do not change. Start a new deployment to give the environment the connection.

**`planetscale_database`**

The connection gives each deployment database URLs in environment variables. `config.planetscaleDatabase.branch` takes the branch id or its name, such as `main`. The connection stores the id, so a renamed branch keeps it. `envVars` names the variable of each URL:
- `url` is the read-write URL, and is required.
- `unpooledUrl` is the read-write URL that skips PgBouncer. Only Postgres databases have it.
- `replicaUrl` turns the read-only replica URL on.

Unkey sets names that start with `UNKEY`, and app connections set names that end with `_HOST`, so a variable cannot use either.

- The branch can still provision. Each deployment needs a ready branch to get its credentials, also a deployment that a Git push starts. A deployment that starts before `databases.listBranches` shows the branch `ready` can fail, and it does not restart when the branch becomes ready. Redeploy once the branch is `ready`.
- A read-only replica URL needs a branch with replicas. Without them you get a `412`.
- A variable name that the environment already has gets a `400` that names it.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must be able to read the resource. For a `planetscale_database`, that is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

It must also be able to write the credentials of the database, because Unkey creates a credential for each deployment of the connected environment. The caller never gets the credential. That is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*/credentials/*#write` (for the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*/credentials/*#write` (for the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>/credentials/*#write` (for one database)

And it must be able to write the connections of the environment, with one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#write` (to connect any environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#write` (to connect one environment)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchNotFound

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="branchNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: connect

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connect" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "payments-service",
    resourceId: "psdb_1234abcd",
    resourceType: "planetscale_database",
    app: "payments-api",
    environment: "production",
    config: {
      planetscaleDatabase: {
        branch: "main",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "payments-service",
    resourceId: "psdb_1234abcd",
    resourceType: "planetscale_database",
    app: "payments-api",
    environment: "production",
    config: {
      planetscaleDatabase: {
        branch: "main",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: connected

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: connectionExists

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connectionExists" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="databaseNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: environmentNotFound

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="environmentNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: keyTaken

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="keyTaken" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: noReplicas

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="noReplicas" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: withReadOnlyUrl

<!-- UsageSnippet language="typescript" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="withReadOnlyUrl" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.createConnection({
    project: "payments-service",
    resourceId: "psdb_1234abcd",
    resourceType: "planetscale_database",
    app: "payments-api",
    environment: "production",
    config: {
      planetscaleDatabase: {
        branch: "main",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsCreateConnection } from "@unkey/api/funcs/connectionsCreateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsCreateConnection(unkey, {
    project: "payments-service",
    resourceId: "psdb_1234abcd",
    resourceType: "planetscale_database",
    app: "payments-api",
    environment: "production",
    config: {
      planetscaleDatabase: {
        branch: "main",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsCreateConnection failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2ConnectionsCreateConnectionRequestBody](../../models/components/v2connectionscreateconnectionrequestbody.md)                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2ConnectionsCreateConnectionResponseBody](../../models/components/v2connectionscreateconnectionresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.ConflictErrorResponse           | 409                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## deleteConnection

Delete one connection of an environment to a resource. New deployments of the environment no longer get what the connection gave them. The resource itself stays as it is.

The connection is deleted at once.

**`planetscale_database`**

New deployments get no URL of the database anymore, and the database stays connected to the project. The credentials that deployments got from the connection are deleted in PlanetScale in the background, which can finish before or after the response. A deployment that runs loses its database access when its credential is deleted, so make sure that running deployments no longer need the database before you delete the connection. If a delete fails, Unkey tries again later, so no credential stays.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#delete` (to delete any connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#delete` (to delete the connections of one environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/<connection_id>#delete` (to delete one connection)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: connectionNotFound

<!-- UsageSnippet language="typescript" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="connectionNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.deleteConnection({
    connectionId: "conn_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsDeleteConnection } from "@unkey/api/funcs/connectionsDeleteConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsDeleteConnection(unkey, {
    connectionId: "conn_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsDeleteConnection failed:", res.error);
  }
}

run();
```
### Example Usage: delete

<!-- UsageSnippet language="typescript" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="delete" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.deleteConnection({
    connectionId: "conn_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsDeleteConnection } from "@unkey/api/funcs/connectionsDeleteConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsDeleteConnection(unkey, {
    connectionId: "conn_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsDeleteConnection failed:", res.error);
  }
}

run();
```
### Example Usage: deleted

<!-- UsageSnippet language="typescript" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="deleted" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.deleteConnection({
    connectionId: "conn_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsDeleteConnection } from "@unkey/api/funcs/connectionsDeleteConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsDeleteConnection(unkey, {
    connectionId: "conn_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsDeleteConnection failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2ConnectionsDeleteConnectionRequestBody](../../models/components/v2connectionsdeleteconnectionrequestbody.md)                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2ConnectionsDeleteConnectionResponseBody](../../models/components/v2connectionsdeleteconnectionresponsebody.md)\>**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/json                    |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## listConnections

List the connections of a project to resources of one type. Every connection has the same fields for each resource type. `config` holds the settings of the connection, in one member named after the type of the resource.

Connections of deleted environments are left out. `resourceId`, `app` and `environment` are optional filters. Set `resourceId` to list the connections of one resource, and `app`, or `app` and `environment`, to list the connections of one app or one environment. Results are ordered by connection id. Use `cursor` to page through them.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

The list holds only the connections the key can read:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#read` (to read every connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#read` (to read the connections of one environment)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byDatabase

<!-- UsageSnippet language="typescript" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byDatabase" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.listConnections({
    project: "payments-service",
    resourceId: "psdb_1234abcd",
    resourceType: "planetscale_database",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsListConnections } from "@unkey/api/funcs/connectionsListConnections.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsListConnections(unkey, {
    project: "payments-service",
    resourceId: "psdb_1234abcd",
    resourceType: "planetscale_database",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsListConnections failed:", res.error);
  }
}

run();
```
### Example Usage: byEnvironment

<!-- UsageSnippet language="typescript" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byEnvironment" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.listConnections({
    project: "payments-service",
    resourceType: "planetscale_database",
    app: "payments-api",
    environment: "production",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsListConnections } from "@unkey/api/funcs/connectionsListConnections.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsListConnections(unkey, {
    project: "payments-service",
    resourceType: "planetscale_database",
    app: "payments-api",
    environment: "production",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsListConnections failed:", res.error);
  }
}

run();
```
### Example Usage: connectionList

<!-- UsageSnippet language="typescript" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="connectionList" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.listConnections({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    cursor: "conn_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsListConnections } from "@unkey/api/funcs/connectionsListConnections.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsListConnections(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    cursor: "conn_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsListConnections failed:", res.error);
  }
}

run();
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="typescript" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="databaseNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.listConnections({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    cursor: "conn_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsListConnections } from "@unkey/api/funcs/connectionsListConnections.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsListConnections(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    cursor: "conn_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsListConnections failed:", res.error);
  }
}

run();
```
### Example Usage: environmentNotFound

<!-- UsageSnippet language="typescript" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="environmentNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.listConnections({
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    cursor: "conn_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsListConnections } from "@unkey/api/funcs/connectionsListConnections.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsListConnections(unkey, {
    project: "proj_1234abcd",
    resourceId: "proj_1234abcd",
    resourceType: "planetscale_database",
    app: "proj_1234abcd",
    environment: "proj_1234abcd",
    cursor: "conn_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsListConnections failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2ConnectionsListConnectionsRequestBody](../../models/components/v2connectionslistconnectionsrequestbody.md)                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2ConnectionsListConnectionsResponseBody](../../models/components/v2connectionslistconnectionsresponsebody.md)\>**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/json                    |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## updateConnection

Replace the config of a connection. `config` has one member, named after the type of the resource of the connection.

The request replaces the whole config, so send every part you want to keep. `connections.listConnections` gives the config the connection has now. If the connection is gone, you get a `404`, and the request creates nothing.

Deployments that run do not change. Start a new deployment to give the environment the new config.

**`planetscale_database`**

`config.planetscaleDatabase.branch` takes the branch id or its name, such as `main`. A connection stays on its branch. Another branch gets a `412`. Delete the connection and create it again to move the environment to another branch. `envVars` names the variable of each URL:
- `url` is the read-write URL, and is required.
- `unpooledUrl` is the read-write URL that skips PgBouncer. Only Postgres databases have it.
- `replicaUrl` turns the read-only replica URL on. Send the config without it to turn it off.

Unkey sets names that start with `UNKEY`, and app connections set names that end with `_HOST`, so a variable cannot use either.

- A read-only replica URL needs a branch with replicas. Without them you get a `412`.
- If PlanetScale deleted the branch, the request can still turn the read-only replica URL off. Send `branch` as the id the connection has. Any other change gets a `404`.
- A variable name that the environment already has gets a `400` that names it.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must be able to read the resource. For a `planetscale_database`, that is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

It must also be able to write the credentials of the database, because Unkey creates a credential for each deployment of the connected environment. The caller never gets the credential. That is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*/credentials/*#write` (for the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*/credentials/*#write` (for the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>/credentials/*#write` (for one database)

And it must be able to write the connection, with one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#write` (to change any connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#write` (to change the connections of one environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/<connection_id>#write` (to change one connection)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchNotFound

<!-- UsageSnippet language="typescript" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="branchNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.updateConnection({
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsUpdateConnection } from "@unkey/api/funcs/connectionsUpdateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsUpdateConnection(unkey, {
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsUpdateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: connectionNotFound

<!-- UsageSnippet language="typescript" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="connectionNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.updateConnection({
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsUpdateConnection } from "@unkey/api/funcs/connectionsUpdateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsUpdateConnection(unkey, {
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsUpdateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: keyTaken

<!-- UsageSnippet language="typescript" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="keyTaken" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.updateConnection({
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsUpdateConnection } from "@unkey/api/funcs/connectionsUpdateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsUpdateConnection(unkey, {
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsUpdateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: noReplicas

<!-- UsageSnippet language="typescript" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="noReplicas" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.updateConnection({
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsUpdateConnection } from "@unkey/api/funcs/connectionsUpdateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsUpdateConnection(unkey, {
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsUpdateConnection failed:", res.error);
  }
}

run();
```
### Example Usage: otherBranch

<!-- UsageSnippet language="typescript" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="otherBranch" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.connections.updateConnection({
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { connectionsUpdateConnection } from "@unkey/api/funcs/connectionsUpdateConnection.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await connectionsUpdateConnection(unkey, {
    connectionId: "conn_1234abcd",
    config: {
      planetscaleDatabase: {
        branch: "b4n8w2yc6rtv",
        envVars: {
          url: "PAYMENTS_URL",
          unpooledUrl: "PAYMENTS_UNPOOLED_URL",
          replicaUrl: "PAYMENTS_REPLICA_URL",
        },
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("connectionsUpdateConnection failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2ConnectionsUpdateConnectionRequestBody](../../models/components/v2connectionsupdateconnectionrequestbody.md)                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2ConnectionsUpdateConnectionResponseBody](../../models/components/v2connectionsupdateconnectionresponsebody.md)\>**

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