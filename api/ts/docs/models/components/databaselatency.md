# DatabaseLatency

Query latency.

## Example Usage

```typescript
import { DatabaseLatency } from "@unkey/api/models/components";

let value: DatabaseLatency = {
  p95Ms: 12.4,
};
```

## Fields

| Field                                                                             | Type                                                                              | Required                                                                          | Description                                                                       | Example                                                                           |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `p95Ms`                                                                           | *number*                                                                          | :heavy_check_mark:                                                                | The most recent p95 query latency, in milliseconds. 0 if PlanetScale has no data. | 12.4                                                                              |