# V2DatabasesConnectDatabaseRequestBody

## Example Usage

```typescript
import { V2DatabasesConnectDatabaseRequestBody } from "@unkey/api/models/components";

let value: V2DatabasesConnectDatabaseRequestBody = {
  project: "proj_1234abcd",
  planetscale: {
    organization: "acme",
    database: "payments",
  },
};
```

## Fields

| Field                                                                                                                                                      | Type                                                                                                                                                       | Required                                                                                                                                                   | Description                                                                                                                                                | Example                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `project`                                                                                                                                                  | *string*                                                                                                                                                   | :heavy_check_mark:                                                                                                                                         | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                           | proj_1234abcd                                                                                                                                              |
| `planetscale`                                                                                                                                              | [components.V2DatabasesConnectDatabasePlanetscale](../../models/components/v2databasesconnectdatabaseplanetscale.md)                                       | :heavy_check_mark:                                                                                                                                         | The database in PlanetScale. Database names are only unique within an organization, so the organization and the name together say which database you mean. |                                                                                                                                                            |