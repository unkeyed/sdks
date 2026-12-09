# Databases

## Overview

Database operations

### Available Operations

* [ConnectDatabase](#connectdatabase) - Connect database
* [CreateBranch](#createbranch) - Create database branch
* [CreateDatabase](#createdatabase) - Create database
* [DisconnectDatabase](#disconnectdatabase) - Disconnect database
* [ListBranches](#listbranches) - List database branches
* [ListDatabases](#listdatabases) - List databases

## ConnectDatabase

Connect a database that already exists in PlanetScale to a project.

Unkey reads the database from PlanetScale with the PlanetScale account of the workspace. Nothing changes in PlanetScale.

After this, connect an environment of the project to a branch of the database to give its deployments a database URL.

**Important**:
- The workspace must have exactly one PlanetScale account connected. With more than one you get a `412`.
- The databases can be in any organization that the PlanetScale account can see. `integrations.planetscale.listOrganizations` lists them.
- A database that is already connected to the project gets a `409`.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#write` (to connect a database to any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#write` (to connect a database to one project)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: alreadyConnected

<!-- UsageSnippet language="go" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="alreadyConnected" -->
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

    res, err := s.Databases.ConnectDatabase(ctx, components.V2DatabasesConnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesConnectDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesConnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: connect

<!-- UsageSnippet language="go" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="connect" -->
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

    res, err := s.Databases.ConnectDatabase(ctx, components.V2DatabasesConnectDatabaseRequestBody{
        Project: "payments-service",
        Planetscale: components.V2DatabasesConnectDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesConnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: connected

<!-- UsageSnippet language="go" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="connected" -->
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

    res, err := s.Databases.ConnectDatabase(ctx, components.V2DatabasesConnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesConnectDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesConnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="go" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="databaseNotFound" -->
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

    res, err := s.Databases.ConnectDatabase(ctx, components.V2DatabasesConnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesConnectDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesConnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: projectNotFound

<!-- UsageSnippet language="go" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="projectNotFound" -->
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

    res, err := s.Databases.ConnectDatabase(ctx, components.V2DatabasesConnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesConnectDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesConnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="go" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="reconnectRequired" -->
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

    res, err := s.Databases.ConnectDatabase(ctx, components.V2DatabasesConnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesConnectDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesConnectDatabaseResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                            | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                | [context.Context](https://pkg.go.dev/context#Context)                                                                | :heavy_check_mark:                                                                                                   | The context to use for the request.                                                                                  |
| `request`                                                                                                            | [components.V2DatabasesConnectDatabaseRequestBody](../../models/components/v2databasesconnectdatabaserequestbody.md) | :heavy_check_mark:                                                                                                   | The request object to use for the request.                                                                           |
| `opts`                                                                                                               | [][operations.Option](../../models/operations/option.md)                                                             | :heavy_minus_sign:                                                                                                   | The options for this request.                                                                                        |

### Response

**[*operations.DatabasesConnectDatabaseResponse](../../models/operations/databasesconnectdatabaseresponse.md), error**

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

## CreateBranch

Create a branch of a PlanetScale database that is connected to a project. PlanetScale bills the new branch.

The new branch starts from `parent`, or from the default branch of the database without it. A Postgres branch is created as a single node, without replicas.

The response has the id of the new branch. PlanetScale is still creating the branch when the response comes back. List the branches of the database to see when it is ready.

**Important**:
- The database and the parent branch must be ready. If one is not, you get a `412`.
- A branch name that the database already has gets a `409`.
- If PlanetScale refuses the create, for example because it does not offer the cluster size, you get a `412`.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#write` (to create a branch of any database)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#write` (to create a branch of any database of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#write` (to create a branch of one database)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchExists

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="branchExists" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Name: "preview",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: created

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="created" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Name: "preview",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="databaseNotFound" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Name: "preview",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: fromParent

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="fromParent" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "psdb_1234abcd",
        Name: "staging",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: notReady

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="notReady" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Name: "preview",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: parentNotFound

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="parentNotFound" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Name: "preview",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: preview

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="preview" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "payments-service",
        Database: "payments",
        Name: "preview",
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_DEV_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: refused

<!-- UsageSnippet language="go" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="refused" -->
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

    res, err := s.Databases.CreateBranch(ctx, components.V2DatabasesCreateBranchRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Name: "preview",
        Parent: unkey.Pointer("main"),
        Cluster: components.V2DatabasesCreateBranchCluster{
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateBranchResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                      | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                          | [context.Context](https://pkg.go.dev/context#Context)                                                          | :heavy_check_mark:                                                                                             | The context to use for the request.                                                                            |
| `request`                                                                                                      | [components.V2DatabasesCreateBranchRequestBody](../../models/components/v2databasescreatebranchrequestbody.md) | :heavy_check_mark:                                                                                             | The request object to use for the request.                                                                     |
| `opts`                                                                                                         | [][operations.Option](../../models/operations/option.md)                                                       | :heavy_minus_sign:                                                                                             | The options for this request.                                                                                  |

### Response

**[*operations.DatabasesCreateBranchResponse](../../models/operations/databasescreatebranchresponse.md), error**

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

## CreateDatabase

Create a new database in PlanetScale and connect it to a project. PlanetScale bills the database from the moment it is created.

Unkey checks the project and the PlanetScale account first, so a request that cannot be connected creates nothing.

The new database is not ready at once. List the databases of the project to see when its availability is `ready`.

**Important**:
- The workspace must have exactly one PlanetScale account connected. With more than one you get a `412`.
- The database can be in any organization that the PlanetScale account can see. `integrations.planetscale.listOrganizations` lists them.
- A region that `integrations.planetscale.listRegions` does not list gets a `400`.
- If the organization already has a database with this name, you get a `409`.
- If PlanetScale does not confirm the create, you get a `503`. The database can exist. Check the organization in PlanetScale before you try again, so you are not billed twice.
- If PlanetScale created the database but Unkey could not connect it, you get a `409` with the type `database_created_not_connected`. PlanetScale bills that database. Connect it with `databases.connectDatabase`, or delete it in PlanetScale.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#write` (to create a database in any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#write` (to create a database in one project)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: created

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="created" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: createdNotConnected

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="createdNotConnected" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: nameTaken

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="nameTaken" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: planetscaleForbids

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="planetscaleForbids" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: postgres

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="postgres" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "payments-service",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: projectNotFound

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="projectNotFound" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: refused

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="refused" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: regionNotAws

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="regionNotAws" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: unconfirmed

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="unconfirmed" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "payments",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterHa,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: withStorage

<!-- UsageSnippet language="go" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="withStorage" -->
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

    res, err := s.Databases.CreateDatabase(ctx, components.V2DatabasesCreateDatabaseRequestBody{
        Project: "proj_1234abcd",
        Planetscale: components.V2DatabasesCreateDatabasePlanetscale{
            Organization: "acme",
            Database: "analytics",
        },
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
        Cluster: components.V2DatabasesCreateDatabaseCluster{
            Type: components.DatabaseClusterSingle,
            Size: "PS_10_AWS_ARM",
        },
        Storage: &components.V2DatabasesCreateDatabaseStorage{
            MibMin: 10240,
            MibMax: 102400,
        },
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesCreateDatabaseResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                          | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `ctx`                                                                                                              | [context.Context](https://pkg.go.dev/context#Context)                                                              | :heavy_check_mark:                                                                                                 | The context to use for the request.                                                                                |
| `request`                                                                                                          | [components.V2DatabasesCreateDatabaseRequestBody](../../models/components/v2databasescreatedatabaserequestbody.md) | :heavy_check_mark:                                                                                                 | The request object to use for the request.                                                                         |
| `opts`                                                                                                             | [][operations.Option](../../models/operations/option.md)                                                           | :heavy_minus_sign:                                                                                                 | The options for this request.                                                                                      |

### Response

**[*operations.DatabasesCreateDatabaseResponse](../../models/operations/databasescreatedatabaseresponse.md), error**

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

## DisconnectDatabase

Disconnect a database from a project, and every environment from the database. The database stays in PlanetScale, and nothing changes there except that the credentials of deployments are deleted.

The response comes at once, and Unkey does the disconnect after it, usually within seconds:
- It deletes the connections of the environments to the database.
- It deletes, in PlanetScale, the credentials that deployments have for the database. A deployment that runs loses its access to the database.
- It removes the database from the project.

Until then, `databases.listDatabases` still lists the database. Unkey retries a failed delete on its own.

If Unkey has lost its access to PlanetScale while deployments have credentials for the database, it cannot delete them, and you get a `412`. Connect PlanetScale again, then send the request again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#delete` (to disconnect any database)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#delete` (to disconnect any database of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#delete` (to disconnect one database)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byId

<!-- UsageSnippet language="go" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="byId" -->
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

    res, err := s.Databases.DisconnectDatabase(ctx, components.V2DatabasesDisconnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Database: "psdb_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesDisconnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: byName

<!-- UsageSnippet language="go" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="byName" -->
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

    res, err := s.Databases.DisconnectDatabase(ctx, components.V2DatabasesDisconnectDatabaseRequestBody{
        Project: "payments-service",
        Database: "payments",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesDisconnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="go" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="databaseNotFound" -->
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

    res, err := s.Databases.DisconnectDatabase(ctx, components.V2DatabasesDisconnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesDisconnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: disconnected

<!-- UsageSnippet language="go" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="disconnected" -->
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

    res, err := s.Databases.DisconnectDatabase(ctx, components.V2DatabasesDisconnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesDisconnectDatabaseResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="go" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="reconnectRequired" -->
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

    res, err := s.Databases.DisconnectDatabase(ctx, components.V2DatabasesDisconnectDatabaseRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesDisconnectDatabaseResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                                  | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                      | [context.Context](https://pkg.go.dev/context#Context)                                                                      | :heavy_check_mark:                                                                                                         | The context to use for the request.                                                                                        |
| `request`                                                                                                                  | [components.V2DatabasesDisconnectDatabaseRequestBody](../../models/components/v2databasesdisconnectdatabaserequestbody.md) | :heavy_check_mark:                                                                                                         | The request object to use for the request.                                                                                 |
| `opts`                                                                                                                     | [][operations.Option](../../models/operations/option.md)                                                                   | :heavy_minus_sign:                                                                                                         | The options for this request.                                                                                              |

### Response

**[*operations.DatabasesDisconnectDatabaseResponse](../../models/operations/databasesdisconnectdatabaseresponse.md), error**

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
| apierrors.APIError                        | 4XX, 5XX                                  | \*/\*                                     |

## ListBranches

List the branches of a PlanetScale database that is connected to a project.

Name the database by its Unkey id or by its name in PlanetScale. If two databases of the project have the name, you get a `400` and must use the id.

An environment connects to a branch, not to a database. Use this to get the id of the branch before you connect an environment.

The branches come from PlanetScale at the time of the request. Nothing is cached. Results are paginated; when `hasMore` is true, pass the returned `cursor` to fetch the next page.

**Important**: the workspace must have a PlanetScale account connected. Without one you get a `404`. If PlanetScale refuses the connection, you get a `412` and must connect PlanetScale again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: ambiguousName

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="ambiguousName" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: branches

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="branches" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: byId

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="byId" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "psdb_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: byName

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="byName" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "payments-service",
        Database: "payments",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="databaseNotFound" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: paginated

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="paginated" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "payments-service",
        Database: "payments",
        Limit: unkey.Pointer[int64](20),
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: planetscaleForbids

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleForbids" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleRateLimited" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleUnavailable" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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
### Example Usage: reconnectRequired

<!-- UsageSnippet language="go" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="reconnectRequired" -->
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

    res, err := s.Databases.ListBranches(ctx, components.V2DatabasesListBranchesRequestBody{
        Project: "proj_1234abcd",
        Database: "proj_1234abcd",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListBranchesResponseBody != nil {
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

| Parameter                                                                                                      | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                          | [context.Context](https://pkg.go.dev/context#Context)                                                          | :heavy_check_mark:                                                                                             | The context to use for the request.                                                                            |
| `request`                                                                                                      | [components.V2DatabasesListBranchesRequestBody](../../models/components/v2databaseslistbranchesrequestbody.md) | :heavy_check_mark:                                                                                             | The request object to use for the request.                                                                     |
| `opts`                                                                                                         | [][operations.Option](../../models/operations/option.md)                                                       | :heavy_minus_sign:                                                                                             | The options for this request.                                                                                  |

### Response

**[*operations.DatabasesListBranchesResponse](../../models/operations/databaseslistbranchesresponse.md), error**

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

## ListDatabases

List the PlanetScale databases connected to a project, with their live state and metrics from PlanetScale.

The top-level fields and `planetscale` are what Unkey stores about the database. `details` is what PlanetScale reports right now, and `details.metrics` holds the last 24 hours of metrics for the default branch.

If PlanetScale can't answer for a database, for example because it was deleted or the account lost access, the database still appears without `details`. `status` is `deleted` or `unreachable`, and for `unreachable`, `error` tells you why. One unreachable database never fails the whole request.

Results are ordered by database ID. When `hasMore` is true, pass the returned `cursor` to fetch the next page.

The workspace needs the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (any database in any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (any database in one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (one database)

The list only includes databases your key can read.

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byProjectId

<!-- UsageSnippet language="go" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="byProjectId" -->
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

    res, err := s.Databases.ListDatabases(ctx, components.V2DatabasesListDatabasesRequestBody{
        Project: "proj_1234abcd",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListDatabasesResponseBody != nil {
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
### Example Usage: byProjectSlug

<!-- UsageSnippet language="go" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="byProjectSlug" -->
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

    res, err := s.Databases.ListDatabases(ctx, components.V2DatabasesListDatabasesRequestBody{
        Project: "payments-service",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListDatabasesResponseBody != nil {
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
### Example Usage: databaseList

<!-- UsageSnippet language="go" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="databaseList" -->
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

    res, err := s.Databases.ListDatabases(ctx, components.V2DatabasesListDatabasesRequestBody{
        Project: "proj_1234abcd",
        Cursor: unkey.Pointer("psdb_1234abcd"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListDatabasesResponseBody != nil {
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
### Example Usage: paginated

<!-- UsageSnippet language="go" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="paginated" -->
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

    res, err := s.Databases.ListDatabases(ctx, components.V2DatabasesListDatabasesRequestBody{
        Project: "payments-service",
        Limit: unkey.Pointer[int64](10),
        Cursor: unkey.Pointer("psdb_1234abcd"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListDatabasesResponseBody != nil {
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
### Example Usage: projectNotFound

<!-- UsageSnippet language="go" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="projectNotFound" -->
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

    res, err := s.Databases.ListDatabases(ctx, components.V2DatabasesListDatabasesRequestBody{
        Project: "proj_1234abcd",
        Cursor: unkey.Pointer("psdb_1234abcd"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2DatabasesListDatabasesResponseBody != nil {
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

| Parameter                                                                                                        | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                            | [context.Context](https://pkg.go.dev/context#Context)                                                            | :heavy_check_mark:                                                                                               | The context to use for the request.                                                                              |
| `request`                                                                                                        | [components.V2DatabasesListDatabasesRequestBody](../../models/components/v2databaseslistdatabasesrequestbody.md) | :heavy_check_mark:                                                                                               | The request object to use for the request.                                                                       |
| `opts`                                                                                                           | [][operations.Option](../../models/operations/option.md)                                                         | :heavy_minus_sign:                                                                                               | The options for this request.                                                                                    |

### Response

**[*operations.DatabasesListDatabasesResponse](../../models/operations/databaseslistdatabasesresponse.md), error**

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