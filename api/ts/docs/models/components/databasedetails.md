# DatabaseDetails

What PlanetScale reports about the database at the time of the request. Left out when `status` is `deleted` or `unreachable`.

## Example Usage

```typescript
import { DatabaseDetails } from "@unkey/api/models/components";

let value: DatabaseDetails = {
  region: {
    slug: "us-east",
    displayName: "AWS us-east-1",
  },
  branches: {
    default: "main",
    count: 2,
  },
  schema: {
    tables: 14,
    updatedAt: 1762102800000,
  },
  metrics: {
    queries: [
      {
        time: 1763640000000,
        value: 41.2,
      },
    ],
    latency: {
      p95Ms: 12.4,
    },
    cpu: {
      ratio: 0.31,
      ratioHourMin: 0.08,
    },
    storage: {
      ratio: 0.42,
    },
    connections: 18,
  },
};
```

## Fields

| Field                                                                                                                            | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `region`                                                                                                                         | [components.DatabaseRegion](../../models/components/databaseregion.md)                                                           | :heavy_check_mark:                                                                                                               | The PlanetScale region the database runs in.                                                                                     |
| `branches`                                                                                                                       | [components.DatabaseBranches](../../models/components/databasebranches.md)                                                       | :heavy_check_mark:                                                                                                               | The branches of the database.                                                                                                    |
| `schema`                                                                                                                         | [components.DatabaseSchema](../../models/components/databaseschema.md)                                                           | :heavy_check_mark:                                                                                                               | The schema of the default branch.                                                                                                |
| `metrics`                                                                                                                        | [components.DatabaseMetrics](../../models/components/databasemetrics.md)                                                         | :heavy_minus_sign:                                                                                                               | Metrics of the default branch over the last 24 hours. Left out if the database isn't `ready` or PlanetScale returned no metrics. |