# DatabaseMetricsPoint

One value of a metric.

## Example Usage

```typescript
import { DatabaseMetricsPoint } from "@unkey/api/models/components";

let value: DatabaseMetricsPoint = {
  time: 1763640000000,
  value: 41.2,
};
```

## Fields

| Field                                            | Type                                             | Required                                         | Description                                      | Example                                          |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `time`                                           | *number*                                         | :heavy_check_mark:                               | The start of the interval, in Unix milliseconds. | 1763640000000                                    |
| `value`                                          | *number*                                         | :heavy_check_mark:                               | The value of the metric in the interval.         | 41.2                                             |