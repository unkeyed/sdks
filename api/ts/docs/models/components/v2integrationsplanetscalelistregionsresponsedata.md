# V2IntegrationsPlanetscaleListRegionsResponseData

An AWS region that the organization can create databases in.

## Example Usage

```typescript
import { V2IntegrationsPlanetscaleListRegionsResponseData } from "@unkey/api/models/components";

let value: V2IntegrationsPlanetscaleListRegionsResponseData = {
  slug: "us-east",
  displayName: "AWS us-east-1",
  default: true,
  engines: [
    "postgresql",
    "mysql",
    "neki",
  ],
};
```

## Fields

| Field                                                                                                                                       | Type                                                                                                                                        | Required                                                                                                                                    | Description                                                                                                                                 | Example                                                                                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`                                                                                                                                      | *string*                                                                                                                                    | :heavy_check_mark:                                                                                                                          | PlanetScale's identifier for the region. Send it as `region` to `databases.createDatabase` and `integrations.planetscale.listClusterSizes`. | us-east                                                                                                                                     |
| `displayName`                                                                                                                               | *string*                                                                                                                                    | :heavy_check_mark:                                                                                                                          | The name of the region as PlanetScale shows it.                                                                                             | AWS us-east-1                                                                                                                               |
| `default`                                                                                                                                   | *boolean*                                                                                                                                   | :heavy_check_mark:                                                                                                                          | Whether PlanetScale uses this region for the organization when a request names no region.                                                   | true                                                                                                                                        |
| `engines`                                                                                                                                   | [components.DatabaseEngine](../../models/components/databaseengine.md)[]                                                                    | :heavy_check_mark:                                                                                                                          | The engines that can run in the region.                                                                                                     | [<br/>"postgresql",<br/>"mysql",<br/>"neki"<br/>]                                                                                           |