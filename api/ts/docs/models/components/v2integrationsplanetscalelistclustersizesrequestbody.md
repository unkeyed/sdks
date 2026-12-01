# V2IntegrationsPlanetscaleListClusterSizesRequestBody

## Example Usage

```typescript
import { V2IntegrationsPlanetscaleListClusterSizesRequestBody } from "@unkey/api/models/components";

let value: V2IntegrationsPlanetscaleListClusterSizesRequestBody = {
  organization: "acme",
  engine: "postgresql",
  region: "us-east",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  | Example                                                                                      |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `organization`                                                                               | *string*                                                                                     | :heavy_check_mark:                                                                           | The name of the PlanetScale organization, from `integrations.planetscale.listOrganizations`. | acme                                                                                         |
| `engine`                                                                                     | [components.DatabaseEngine](../../models/components/databaseengine.md)                       | :heavy_check_mark:                                                                           | The database engine. `mysql` means Vitess.                                                   | postgresql                                                                                   |
| `region`                                                                                     | *string*                                                                                     | :heavy_check_mark:                                                                           | The slug of the region, from `integrations.planetscale.listRegions`.                         | us-east                                                                                      |