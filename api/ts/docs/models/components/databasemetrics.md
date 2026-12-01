# DatabaseMetrics

Metrics of the default branch over the last 24 hours. Left out if the database isn't `ready` or PlanetScale returned no metrics.

## Example Usage

```typescript
import { DatabaseMetrics } from "@unkey/api/models/components";

let value: DatabaseMetrics = {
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
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          | Example                                                                                              |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `queries`                                                                                            | [components.DatabaseMetricsPoint](../../models/components/databasemetricspoint.md)[]                 | :heavy_check_mark:                                                                                   | Queries per second over the last 24 hours, oldest first. Times with no data count as 0.              |                                                                                                      |
| `latency`                                                                                            | [components.DatabaseLatency](../../models/components/databaselatency.md)                             | :heavy_check_mark:                                                                                   | Query latency.                                                                                       |                                                                                                      |
| `cpu`                                                                                                | [components.DatabaseCpu](../../models/components/databasecpu.md)                                     | :heavy_minus_sign:                                                                                   | CPU usage. Left out if PlanetScale doesn't report CPU for this database, as on Vitess.               |                                                                                                      |
| `storage`                                                                                            | [components.DatabaseStorage](../../models/components/databasestorage.md)                             | :heavy_minus_sign:                                                                                   | Storage usage. Left out if PlanetScale doesn't report storage for this database, as on Vitess.       |                                                                                                      |
| `connections`                                                                                        | *number*                                                                                             | :heavy_check_mark:                                                                                   | The most recent number of open connections, rounded to a whole number. 0 if PlanetScale has no data. | 18                                                                                                   |