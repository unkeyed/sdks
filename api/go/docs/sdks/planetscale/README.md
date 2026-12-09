# Integrations.Planetscale

## Overview

### Available Operations

* [ConnectAccount](#connectaccount) - Connect PlanetScale
* [DisconnectAccount](#disconnectaccount) - Disconnect PlanetScale
* [ListClusterSizes](#listclustersizes) - List the cluster sizes of a PlanetScale region
* [ListOrganizationDatabases](#listorganizationdatabases) - List the databases of a PlanetScale organization
* [ListOrganizations](#listorganizations) - List PlanetScale organizations
* [ListRegions](#listregions) - List the regions of a PlanetScale organization

## ConnectAccount

Start connecting a PlanetScale account to your workspace. Returns a PlanetScale authorize URL: open it in a browser and give Unkey access to an organization. After that PlanetScale returns to Unkey, which connects the account to the workspace.

The person who opens the URL must be signed in to Unkey. The connection is workspace-wide and the request takes no parameters. After the connect, add a database to a project with `databases.connectDatabase` or `databases.createDatabase`.

Send the request again to reconnect a workspace whose PlanetScale access was revoked.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have the following permission:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#write`

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage

<!-- UsageSnippet language="go" operationID="integrations.planetscale.connectAccount" method="post" path="/v2/integrations/planetscale.connectAccount" example="success" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Integrations.Planetscale.ConnectAccount(ctx)
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleConnectAccountResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `ctx`                                                    | [context.Context](https://pkg.go.dev/context#Context)    | :heavy_check_mark:                                       | The context to use for the request.                      |
| `opts`                                                   | [][operations.Option](../../models/operations/option.md) | :heavy_minus_sign:                                       | The options for this request.                            |

### Response

**[*operations.IntegrationsPlanetscaleConnectAccountResponse](../../models/operations/integrationsplanetscaleconnectaccountresponse.md), error**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| apierrors.BadRequestErrorResponse      | 400                                    | application/json                       |
| apierrors.UnauthorizedErrorResponse    | 401                                    | application/json                       |
| apierrors.ForbiddenErrorResponse       | 403                                    | application/json                       |
| apierrors.TooManyRequestsErrorResponse | 429                                    | application/json                       |
| apierrors.InternalServerErrorResponse  | 500                                    | application/json                       |
| apierrors.APIError                     | 4XX, 5XX                               | \*/\*                                  |

## DisconnectAccount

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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.disconnectAccount" method="post" path="/v2/integrations/planetscale.disconnectAccount" example="disconnected" -->
```go
package main

import(
	"context"
	"os"
	unkey "github.com/unkeyed/sdks/api/go/v4"
	"log"
)

func main() {
    ctx := context.Background()

    s := unkey.New(
        unkey.WithSecurity(os.Getenv("UNKEY_ROOT_KEY")),
    )

    res, err := s.Integrations.Planetscale.DisconnectAccount(ctx)
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleDisconnectAccountResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `ctx`                                                    | [context.Context](https://pkg.go.dev/context#Context)    | :heavy_check_mark:                                       | The context to use for the request.                      |
| `opts`                                                   | [][operations.Option](../../models/operations/option.md) | :heavy_minus_sign:                                       | The options for this request.                            |

### Response

**[*operations.IntegrationsPlanetscaleDisconnectAccountResponse](../../models/operations/integrationsplanetscaledisconnectaccountresponse.md), error**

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

## ListClusterSizes

List the cluster sizes and prices for an engine in an AWS region. Pass `size` as `cluster.size` to `databases.createDatabase` or `databases.createBranch`. A size with `development` set to `true` is for `databases.createBranch` only.

`monthlyPrice` is PlanetScale's monthly list price in USD by cluster type, not a quote. A missing key means no published price for that cluster type. Development sizes have no `monthlyPrice` here, but a development branch can still cost money.

Needs a connected PlanetScale account.

**Required Permissions**

One of:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read`
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read`

Without one you get a `404`.


### Example Usage: notConnected

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="notConnected" -->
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

    res, err := s.Integrations.Planetscale.ListClusterSizes(ctx, components.V2IntegrationsPlanetscaleListClusterSizesRequestBody{
        Organization: "acme",
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListClusterSizesResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="planetscaleRateLimited" -->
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

    res, err := s.Integrations.Planetscale.ListClusterSizes(ctx, components.V2IntegrationsPlanetscaleListClusterSizesRequestBody{
        Organization: "acme",
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListClusterSizesResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="planetscaleUnavailable" -->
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

    res, err := s.Integrations.Planetscale.ListClusterSizes(ctx, components.V2IntegrationsPlanetscaleListClusterSizesRequestBody{
        Organization: "acme",
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListClusterSizesResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: postgres

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="postgres" -->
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

    res, err := s.Integrations.Planetscale.ListClusterSizes(ctx, components.V2IntegrationsPlanetscaleListClusterSizesRequestBody{
        Organization: "acme",
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListClusterSizesResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="reconnectRequired" -->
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

    res, err := s.Integrations.Planetscale.ListClusterSizes(ctx, components.V2IntegrationsPlanetscaleListClusterSizesRequestBody{
        Organization: "acme",
        Engine: components.DatabaseEnginePostgresql,
        Region: "us-east",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListClusterSizesResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                                                          | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                                              | [context.Context](https://pkg.go.dev/context#Context)                                                                                              | :heavy_check_mark:                                                                                                                                 | The context to use for the request.                                                                                                                |
| `request`                                                                                                                                          | [components.V2IntegrationsPlanetscaleListClusterSizesRequestBody](../../models/components/v2integrationsplanetscalelistclustersizesrequestbody.md) | :heavy_check_mark:                                                                                                                                 | The request object to use for the request.                                                                                                         |
| `opts`                                                                                                                                             | [][operations.Option](../../models/operations/option.md)                                                                                           | :heavy_minus_sign:                                                                                                                                 | The options for this request.                                                                                                                      |

### Response

**[*operations.IntegrationsPlanetscaleListClusterSizesResponse](../../models/operations/integrationsplanetscalelistclustersizesresponse.md), error**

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

## ListOrganizationDatabases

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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="databases" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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
### Example Usage: firstPage

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="firstPage" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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
### Example Usage: notConnected

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="notConnected" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="paginated" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
        Limit: unkey.Pointer[int64](20),
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="planetscaleRateLimited" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="planetscaleUnavailable" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="reconnectRequired" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizationDatabases(ctx, components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody{
        Organization: "acme",
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody != nil {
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

| Parameter                                                                                                                                                            | Type                                                                                                                                                                 | Required                                                                                                                                                             | Description                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                                                                | [context.Context](https://pkg.go.dev/context#Context)                                                                                                                | :heavy_check_mark:                                                                                                                                                   | The context to use for the request.                                                                                                                                  |
| `request`                                                                                                                                                            | [components.V2IntegrationsPlanetscaleListOrganizationDatabasesRequestBody](../../models/components/v2integrationsplanetscalelistorganizationdatabasesrequestbody.md) | :heavy_check_mark:                                                                                                                                                   | The request object to use for the request.                                                                                                                           |
| `opts`                                                                                                                                                               | [][operations.Option](../../models/operations/option.md)                                                                                                             | :heavy_minus_sign:                                                                                                                                                   | The options for this request.                                                                                                                                        |

### Response

**[*operations.IntegrationsPlanetscaleListOrganizationDatabasesResponse](../../models/operations/integrationsplanetscalelistorganizationdatabasesresponse.md), error**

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

## ListOrganizations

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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="firstPage" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{})
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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
### Example Usage: notConnected

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="notConnected" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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
### Example Usage: organizations

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="organizations" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="paginated" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{
        Limit: unkey.Pointer[int64](20),
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="planetscaleRateLimited" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="planetscaleUnavailable" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="reconnectRequired" -->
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

    res, err := s.Integrations.Planetscale.ListOrganizations(ctx, components.V2IntegrationsPlanetscaleListOrganizationsRequestBody{
        Cursor: unkey.Pointer("2"),
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListOrganizationsResponseBody != nil {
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

| Parameter                                                                                                                                            | Type                                                                                                                                                 | Required                                                                                                                                             | Description                                                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                                                | [context.Context](https://pkg.go.dev/context#Context)                                                                                                | :heavy_check_mark:                                                                                                                                   | The context to use for the request.                                                                                                                  |
| `request`                                                                                                                                            | [components.V2IntegrationsPlanetscaleListOrganizationsRequestBody](../../models/components/v2integrationsplanetscalelistorganizationsrequestbody.md) | :heavy_check_mark:                                                                                                                                   | The request object to use for the request.                                                                                                           |
| `opts`                                                                                                                                               | [][operations.Option](../../models/operations/option.md)                                                                                             | :heavy_minus_sign:                                                                                                                                   | The options for this request.                                                                                                                        |

### Response

**[*operations.IntegrationsPlanetscaleListOrganizationsResponse](../../models/operations/integrationsplanetscalelistorganizationsresponse.md), error**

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

## ListRegions

List the AWS regions of a PlanetScale organization. Pass `slug` as `region` to `databases.createDatabase` and `integrations.planetscale.listClusterSizes`.

Needs a connected PlanetScale account.

**Required Permissions**

One of:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read`
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read`

Without one you get a `404`.


### Example Usage: notConnected

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="notConnected" -->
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

    res, err := s.Integrations.Planetscale.ListRegions(ctx, components.V2IntegrationsPlanetscaleListRegionsRequestBody{
        Organization: "acme",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListRegionsResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="planetscaleRateLimited" -->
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

    res, err := s.Integrations.Planetscale.ListRegions(ctx, components.V2IntegrationsPlanetscaleListRegionsRequestBody{
        Organization: "acme",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListRegionsResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="planetscaleUnavailable" -->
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

    res, err := s.Integrations.Planetscale.ListRegions(ctx, components.V2IntegrationsPlanetscaleListRegionsRequestBody{
        Organization: "acme",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListRegionsResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="reconnectRequired" -->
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

    res, err := s.Integrations.Planetscale.ListRegions(ctx, components.V2IntegrationsPlanetscaleListRegionsRequestBody{
        Organization: "acme",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListRegionsResponseBody != nil {
        // handle response
    }
}
```
### Example Usage: regions

<!-- UsageSnippet language="go" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="regions" -->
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

    res, err := s.Integrations.Planetscale.ListRegions(ctx, components.V2IntegrationsPlanetscaleListRegionsRequestBody{
        Organization: "acme",
    })
    if err != nil {
        log.Fatal(err)
    }
    if res.V2IntegrationsPlanetscaleListRegionsResponseBody != nil {
        // handle response
    }
}
```

### Parameters

| Parameter                                                                                                                                | Type                                                                                                                                     | Required                                                                                                                                 | Description                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `ctx`                                                                                                                                    | [context.Context](https://pkg.go.dev/context#Context)                                                                                    | :heavy_check_mark:                                                                                                                       | The context to use for the request.                                                                                                      |
| `request`                                                                                                                                | [components.V2IntegrationsPlanetscaleListRegionsRequestBody](../../models/components/v2integrationsplanetscalelistregionsrequestbody.md) | :heavy_check_mark:                                                                                                                       | The request object to use for the request.                                                                                               |
| `opts`                                                                                                                                   | [][operations.Option](../../models/operations/option.md)                                                                                 | :heavy_minus_sign:                                                                                                                       | The options for this request.                                                                                                            |

### Response

**[*operations.IntegrationsPlanetscaleListRegionsResponse](../../models/operations/integrationsplanetscalelistregionsresponse.md), error**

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