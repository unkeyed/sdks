# DatabaseRegion

The PlanetScale region the database runs in.

## Example Usage

```typescript
import { DatabaseRegion } from "@unkey/api/models/components";

let value: DatabaseRegion = {
  slug: "us-east",
  displayName: "AWS us-east-1",
};
```

## Fields

| Field                                           | Type                                            | Required                                        | Description                                     | Example                                         |
| ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `slug`                                          | *string*                                        | :heavy_check_mark:                              | PlanetScale's identifier for the region.        | us-east                                         |
| `displayName`                                   | *string*                                        | :heavy_check_mark:                              | The name of the region as PlanetScale shows it. | AWS us-east-1                                   |