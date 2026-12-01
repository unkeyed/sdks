# V2DatabasesCreateDatabaseStorage

The storage that PlanetScale scales the database between, in MiB.
Omit this field to let PlanetScale pick the storage.


## Example Usage

```typescript
import { V2DatabasesCreateDatabaseStorage } from "@unkey/api/models/components";

let value: V2DatabasesCreateDatabaseStorage = {
  mibMin: 10240,
  mibMax: 102400,
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        | Example                                                                            |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `mibMin`                                                                           | *number*                                                                           | :heavy_check_mark:                                                                 | The smallest storage of the database, in MiB.                                      | 10240                                                                              |
| `mibMax`                                                                           | *number*                                                                           | :heavy_check_mark:                                                                 | The largest storage of the database, in MiB. It must not be smaller than `mibMin`. | 102400                                                                             |