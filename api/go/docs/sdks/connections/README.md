# Connections

## Overview

Operations on the connections of an environment to a resource

### Available Operations

* [CreateConnection](#createconnection) - Create connection
* [DeleteConnection](#deleteconnection) - Delete connection
* [ListConnections](#listconnections) - List connections
* [UpdateConnection](#updateconnection) - Update connection

## CreateConnection

Connect an environment to a resource, and set what the connection gives the deployments of the environment. `config` has one member, named after the type of the resource. `app` and `environment` take an id or a slug.

An environment has one connection to each resource. If the connection exists, you get a `409`. Change its config with `connections.updateConnection`.

Deployments that run do not change. Start a new deployment to give the environment the connection.

**`app`**

The connection reaches another app of the project over private networking. `config.app.envVars.host` is the full name of the variable that gets the target's private hostname, such as `PAYMENTS_HOST`. Unkey adds nothing to it. `config.app.target` selects which deployment of the target app the connection reaches: `{"type": "automatic"}`, or `{"type": "environment", "environmentId": ...}`. A variable name that the environment or another of its connections already has gets a `400` that names it.

**`planetscale_database`**

The connection gives each deployment database URLs in environment variables. `config.planetscaleDatabase.branch` takes the branch id or its name, such as `main`. The connection stores the id, so a renamed branch keeps it. `envVars` names the variable of each URL:
- `url` is the read-write URL, and is required.
- `unpooledUrl` is the read-write URL that skips PgBouncer. Only Postgres databases have it.
- `replicaUrl` turns the read-only replica URL on.

`UNKEY` and names that start with `UNKEY_` or `KUBERNETES_` are reserved for every connection.

- The branch can still provision. Each deployment needs a ready branch to get its credentials, also a deployment that a Git push starts. A deployment that starts before `databases.listBranches` shows the branch `ready` can fail, and it does not restart when the branch becomes ready. Redeploy once the branch is `ready`.
- A read-only replica URL needs a branch with replicas. Without them you get a `412`.
- A variable name that the environment already has gets a `400` that names it.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`. Connections to apps do not need them. They need the `private_network_enable` flag instead, or you get a `403`.

**Required Permissions**

Your root key must be able to read the resource. For an `app`, that is read on the target app, such as `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>#read`, plus read on the target environment when `target.type` is `environment`.

For a `planetscale_database`, that is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

For a `planetscale_database`, it must also be able to write the credentials of the database, because Unkey creates a credential for each deployment of the connected environment. The caller never gets the credential. That is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*/credentials/*#write` (for the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*/credentials/*#write` (for the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>/credentials/*#write` (for one database)

And it must be able to write the connections of the environment, with one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#write` (to connect any environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#write` (to connect one environment)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchNotFound

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="branchNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: connect

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connect" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "payments-service",
        ResourceID: "psdb_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "payments-api",
        Environment: "production",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "main",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: connected

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connected" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: connectionExists

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connectionExists" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="databaseNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: environmentNotFound

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="environmentNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: keyTaken

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="keyTaken" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: noReplicas

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="noReplicas" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "proj_1234abcd",
        ResourceID: "proj_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "proj_1234abcd",
        Environment: "proj_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: withReadOnlyUrl

<!-- UsageSnippet language="go" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="withReadOnlyUrl" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.CreateConnection(ctx, components.V2ConnectionsCreateConnectionRequestBody{
        Project: "payments-service",
        ResourceID: "psdb_1234abcd",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase,
        App: "payments-api",
        Environment: "production",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "main",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsCreateConnectionResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                                  | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                      | [context.Context](https://pkg.go.dev/context#Context)                                                                      | :heavy_check_mark:                                                                                                         | The context to use for the request.                                                                                        |
| `request`                                                                                                                  | [components.V2ConnectionsCreateConnectionRequestBody](../../models/components/v2connectionscreateconnectionrequestbody.md) | :heavy_check_mark:                                                                                                         | The request object to use for the request.                                                                                 |
| `opts`                                                                                                                     | [][operations.Option](../../models/operations/option.md)                                                                   | :heavy_minus_sign:                                                                                                         | The options for this request.                                                                                              |

### Response

**[*operations.ConnectionsCreateConnectionResponse](../../models/operations/connectionscreateconnectionresponse.md), error**

### Errors

| Error Type                                | Status Code                               | Content Type                              |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| apierrors.BadRequestErrorResponse         | 400                                       | application/json                          |
| apierrors.UnauthorizedErrorResponse       | 401                                       | application/json                          |
| apierrors.ForbiddenErrorResponse          | 403                                       | application/json                          |
| apierrors.NotFoundErrorResponse           | 404                                       | application/json                          |
| apierrors.ConflictErrorResponse           | 409                                       | application/json                          |
| apierrors.PreconditionFailedErrorResponse | 412                                       | application/json                          |
| apierrors.TooManyRequestsErrorResponse    | 429                                       | application/json                          |
| apierrors.InternalServerErrorResponse     | 500                                       | application/json                          |
| apierrors.ServiceUnavailableErrorResponse | 503                                       | application/json                          |
| apierrors.APIError                        | 4XX, 5XX                                  | \*/\*                                     |

## DeleteConnection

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

<!-- UsageSnippet language="go" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="connectionNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.DeleteConnection(ctx, components.V2ConnectionsDeleteConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsDeleteConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: delete

<!-- UsageSnippet language="go" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="delete" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.DeleteConnection(ctx, components.V2ConnectionsDeleteConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsDeleteConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: deleted

<!-- UsageSnippet language="go" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="deleted" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.DeleteConnection(ctx, components.V2ConnectionsDeleteConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsDeleteConnectionResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                                  | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                      | [context.Context](https://pkg.go.dev/context#Context)                                                                      | :heavy_check_mark:                                                                                                         | The context to use for the request.                                                                                        |
| `request`                                                                                                                  | [components.V2ConnectionsDeleteConnectionRequestBody](../../models/components/v2connectionsdeleteconnectionrequestbody.md) | :heavy_check_mark:                                                                                                         | The request object to use for the request.                                                                                 |
| `opts`                                                                                                                     | [][operations.Option](../../models/operations/option.md)                                                                   | :heavy_minus_sign:                                                                                                         | The options for this request.                                                                                              |

### Response

**[*operations.ConnectionsDeleteConnectionResponse](../../models/operations/connectionsdeleteconnectionresponse.md), error**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| apierrors.BadRequestErrorResponse      | 400                                    | application/json                       |
| apierrors.UnauthorizedErrorResponse    | 401                                    | application/json                       |
| apierrors.ForbiddenErrorResponse       | 403                                    | application/json                       |
| apierrors.NotFoundErrorResponse        | 404                                    | application/json                       |
| apierrors.TooManyRequestsErrorResponse | 429                                    | application/json                       |
| apierrors.InternalServerErrorResponse  | 500                                    | application/json                       |
| apierrors.APIError                     | 4XX, 5XX                               | \*/\*                                  |

## ListConnections

List the connections of a project. Set `resourceType` to list the connections to resources of one type, or leave it out to list every type. Every connection has the same fields for each resource type. `config` holds the settings of the connection, in one member named after the type of the resource.

Connections of deleted environments are left out. `resourceId`, `app` and `environment` are optional filters. Set `resourceId` to list the connections of one resource, and `app`, or `app` and `environment`, to list the connections of one app or one environment. Results are ordered by connection id. Use `cursor` to page through them.

**Required Permissions**

For `planetscale_database`, your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

Without `resourceType`, your root key must be able to read databases or apps of the project, and the list holds only the types it can read.

For `app`, your root key must be able to read apps of the project, such as `unkey:v1:<workspace_id>:projects/<project_id>/apps/*#read`. The list holds only connections to target apps the key can read. An `app` connection's `resourceId` is the target app, and its `config.app` has the connection name and target rule.

The list holds only the connections the key can read:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#read` (to read every connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#read` (to read the connections of one environment)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byApp

<!-- UsageSnippet language="go" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byApp" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.ListConnections(ctx, components.V2ConnectionsListConnectionsRequestBody{
        Project: "payments-service",
        App: unkey.Pointer("payments-api"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsListConnectionsResponseBody != nil {
        for {
            // handle items

            res, err = res.Next()

            if err != nil {
                // handle error
            }

            if res == nil {
                break
            }
        }
    }
}
```
### Example Usage: byDatabase

<!-- UsageSnippet language="go" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byDatabase" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.ListConnections(ctx, components.V2ConnectionsListConnectionsRequestBody{
        Project: "payments-service",
        ResourceID: unkey.Pointer("psdb_1234abcd"),
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase.ToPointer(),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsListConnectionsResponseBody != nil {
        for {
            // handle items

            res, err = res.Next()

            if err != nil {
                // handle error
            }

            if res == nil {
                break
            }
        }
    }
}
```
### Example Usage: byEnvironment

<!-- UsageSnippet language="go" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byEnvironment" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.ListConnections(ctx, components.V2ConnectionsListConnectionsRequestBody{
        Project: "payments-service",
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase.ToPointer(),
        App: unkey.Pointer("payments-api"),
        Environment: unkey.Pointer("production"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsListConnectionsResponseBody != nil {
        for {
            // handle items

            res, err = res.Next()

            if err != nil {
                // handle error
            }

            if res == nil {
                break
            }
        }
    }
}
```
### Example Usage: connectionList

<!-- UsageSnippet language="go" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="connectionList" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.ListConnections(ctx, components.V2ConnectionsListConnectionsRequestBody{
        Project: "proj_1234abcd",
        ResourceID: unkey.Pointer("proj_1234abcd"),
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase.ToPointer(),
        App: unkey.Pointer("proj_1234abcd"),
        Environment: unkey.Pointer("proj_1234abcd"),
        Cursor: unkey.Pointer("conn_1234abcd"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsListConnectionsResponseBody != nil {
        for {
            // handle items

            res, err = res.Next()

            if err != nil {
                // handle error
            }

            if res == nil {
                break
            }
        }
    }
}
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="go" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="databaseNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.ListConnections(ctx, components.V2ConnectionsListConnectionsRequestBody{
        Project: "proj_1234abcd",
        ResourceID: unkey.Pointer("proj_1234abcd"),
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase.ToPointer(),
        App: unkey.Pointer("proj_1234abcd"),
        Environment: unkey.Pointer("proj_1234abcd"),
        Cursor: unkey.Pointer("conn_1234abcd"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsListConnectionsResponseBody != nil {
        for {
            // handle items

            res, err = res.Next()

            if err != nil {
                // handle error
            }

            if res == nil {
                break
            }
        }
    }
}
```
### Example Usage: environmentNotFound

<!-- UsageSnippet language="go" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="environmentNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.ListConnections(ctx, components.V2ConnectionsListConnectionsRequestBody{
        Project: "proj_1234abcd",
        ResourceID: unkey.Pointer("proj_1234abcd"),
        ResourceType: components.ConnectionResourceTypePlanetscaleDatabase.ToPointer(),
        App: unkey.Pointer("proj_1234abcd"),
        Environment: unkey.Pointer("proj_1234abcd"),
        Cursor: unkey.Pointer("conn_1234abcd"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsListConnectionsResponseBody != nil {
        for {
            // handle items

            res, err = res.Next()

            if err != nil {
                // handle error
            }

            if res == nil {
                break
            }
        }
    }
}
```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `ctx`                                                                                                                    | [context.Context](https://pkg.go.dev/context#Context)                                                                    | :heavy_check_mark:                                                                                                       | The context to use for the request.                                                                                      |
| `request`                                                                                                                | [components.V2ConnectionsListConnectionsRequestBody](../../models/components/v2connectionslistconnectionsrequestbody.md) | :heavy_check_mark:                                                                                                       | The request object to use for the request.                                                                               |
| `opts`                                                                                                                   | [][operations.Option](../../models/operations/option.md)                                                                 | :heavy_minus_sign:                                                                                                       | The options for this request.                                                                                            |

### Response

**[*operations.ConnectionsListConnectionsResponse](../../models/operations/connectionslistconnectionsresponse.md), error**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| apierrors.BadRequestErrorResponse      | 400                                    | application/json                       |
| apierrors.UnauthorizedErrorResponse    | 401                                    | application/json                       |
| apierrors.ForbiddenErrorResponse       | 403                                    | application/json                       |
| apierrors.NotFoundErrorResponse        | 404                                    | application/json                       |
| apierrors.TooManyRequestsErrorResponse | 429                                    | application/json                       |
| apierrors.InternalServerErrorResponse  | 500                                    | application/json                       |
| apierrors.APIError                     | 4XX, 5XX                               | \*/\*                                  |

## UpdateConnection

Replace the config of a connection. `config` has one member, named after the type of the resource of the connection.

The request replaces the whole config, so send every part you want to keep. `connections.listConnections` gives the config the connection has now. If the connection is gone, you get a `404`, and the request creates nothing.

Deployments that run do not change. Start a new deployment to give the environment the new config.

**`app`**

`config.app` replaces the variable name and the target rule of a connection to another app. `envVars.host` is required, so send the current name to keep it. The target app cannot change. A variable name that the environment or another of its connections already has gets a `400` that names it.

**`planetscale_database`**

`config.planetscaleDatabase.branch` takes the branch id or its name, such as `main`. A connection stays on its branch. Another branch gets a `412`. Delete the connection and create it again to move the environment to another branch. `envVars` names the variable of each URL:
- `url` is the read-write URL, and is required.
- `unpooledUrl` is the read-write URL that skips PgBouncer. Only Postgres databases have it.
- `replicaUrl` turns the read-only replica URL on. Send the config without it to turn it off.

`UNKEY` and names that start with `UNKEY_` or `KUBERNETES_` are reserved for every connection.

- A read-only replica URL needs a branch with replicas. Without them you get a `412`.
- If PlanetScale deleted the branch, the request can still turn the read-only replica URL off. Send `branch` as the id the connection has. Any other change gets a `404`.
- A variable name that the environment already has gets a `400` that names it.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`. Connections to apps do not need them. They need the `private_network_enable` flag instead, or you get a `403`.

**Required Permissions**

Your root key must be able to read the resource. For an `app`, that is read on the target app, such as `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>#read`, plus read on the target environment when `target.type` is `environment`.

For a `planetscale_database`, that is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

For a `planetscale_database`, it must also be able to write the credentials of the database, because Unkey creates a credential for each deployment of the connected environment. The caller never gets the credential. That is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*/credentials/*#write` (for the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*/credentials/*#write` (for the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>/credentials/*#write` (for one database)

And it must be able to write the connection, with one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#write` (to change any connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#write` (to change the connections of one environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/<connection_id>#write` (to change one connection)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchNotFound

<!-- UsageSnippet language="go" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="branchNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.UpdateConnection(ctx, components.V2ConnectionsUpdateConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsUpdateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: connectionNotFound

<!-- UsageSnippet language="go" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="connectionNotFound" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.UpdateConnection(ctx, components.V2ConnectionsUpdateConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsUpdateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: keyTaken

<!-- UsageSnippet language="go" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="keyTaken" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.UpdateConnection(ctx, components.V2ConnectionsUpdateConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsUpdateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: noReplicas

<!-- UsageSnippet language="go" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="noReplicas" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.UpdateConnection(ctx, components.V2ConnectionsUpdateConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsUpdateConnectionResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: otherBranch

<!-- UsageSnippet language="go" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="otherBranch" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"github.com/unkeyed/sdks/api/go/v4/models/components"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Connections.UpdateConnection(ctx, components.V2ConnectionsUpdateConnectionRequestBody{
        ConnectionID: "conn_1234abcd",
        Config: components.CreateConnectionConfigUnionConnectionConfig1(
            components.ConnectionConfig1{
                PlanetscaleDatabase: components.PlanetscaleDatabaseConnectionConfig{
                    Branch: "b4n8w2yc6rtv",
                    EnvVars: components.PlanetscaleConnectionEnvVars{
                        URL: "PAYMENTS_URL",
                        UnpooledURL: unkey.Pointer("PAYMENTS_UNPOOLED_URL"),
                        ReplicaURL: unkey.Pointer("PAYMENTS_REPLICA_URL"),
                    },
                },
            },
        ),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2ConnectionsUpdateConnectionResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                                  | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                      | [context.Context](https://pkg.go.dev/context#Context)                                                                      | :heavy_check_mark:                                                                                                         | The context to use for the request.                                                                                        |
| `request`                                                                                                                  | [components.V2ConnectionsUpdateConnectionRequestBody](../../models/components/v2connectionsupdateconnectionrequestbody.md) | :heavy_check_mark:                                                                                                         | The request object to use for the request.                                                                                 |
| `opts`                                                                                                                     | [][operations.Option](../../models/operations/option.md)                                                                   | :heavy_minus_sign:                                                                                                         | The options for this request.                                                                                              |

### Response

**[*operations.ConnectionsUpdateConnectionResponse](../../models/operations/connectionsupdateconnectionresponse.md), error**

### Errors

| Error Type                                | Status Code                               | Content Type                              |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| apierrors.BadRequestErrorResponse         | 400                                       | application/json                          |
| apierrors.UnauthorizedErrorResponse       | 401                                       | application/json                          |
| apierrors.ForbiddenErrorResponse          | 403                                       | application/json                          |
| apierrors.NotFoundErrorResponse           | 404                                       | application/json                          |
| apierrors.PreconditionFailedErrorResponse | 412                                       | application/json                          |
| apierrors.TooManyRequestsErrorResponse    | 429                                       | application/json                          |
| apierrors.InternalServerErrorResponse     | 500                                       | application/json                          |
| apierrors.ServiceUnavailableErrorResponse | 503                                       | application/json                          |
| apierrors.APIError                        | 4XX, 5XX                                  | \*/\*                                     |