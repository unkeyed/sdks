# DatabaseCpu

CPU usage. Left out if PlanetScale doesn't report CPU for this database, as on Vitess.

## Example Usage

```typescript
import { DatabaseCpu } from "@unkey/api/models/components";

let value: DatabaseCpu = {
  ratio: 0.31,
  ratioHourMin: 0.08,
};
```

## Fields

| Field                                                                                                                               | Type                                                                                                                                | Required                                                                                                                            | Description                                                                                                                         | Example                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `ratio`                                                                                                                             | *number*                                                                                                                            | :heavy_check_mark:                                                                                                                  | The most recent CPU usage, from 0 to 1.                                                                                             | 0.31                                                                                                                                |
| `ratioHourMin`                                                                                                                      | *number*                                                                                                                            | :heavy_check_mark:                                                                                                                  | The lowest CPU usage in the last hour, from 0 to 1. A high value means the database was busy the whole hour, not just for a moment. | 0.08                                                                                                                                |