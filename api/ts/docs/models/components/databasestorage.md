# DatabaseStorage

Storage usage. Left out if PlanetScale doesn't report storage for this database, as on Vitess.

## Example Usage

```typescript
import { DatabaseStorage } from "@unkey/api/models/components";

let value: DatabaseStorage = {
  ratio: 0.42,
};
```

## Fields

| Field                                      | Type                                       | Required                                   | Description                                | Example                                    |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------ | ------------------------------------------ | ------------------------------------------ |
| `ratio`                                    | *number*                                   | :heavy_check_mark:                         | How full the fullest disk is, from 0 to 1. | 0.42                                       |