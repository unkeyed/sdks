# DatabasePlanetscale

Where the database is in PlanetScale. Without `details`, PlanetScale didn't answer, so the names are the last ones Unkey saw.

## Example Usage

```typescript
import { DatabasePlanetscale } from "@unkey/api/models/components";

let value: DatabasePlanetscale = {
  organization: "acme",
  database: "payments",
  id: "x7k2p9qhd1mz",
};
```

## Fields

| Field                                     | Type                                      | Required                                  | Description                               | Example                                   |
| ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- | ----------------------------------------- |
| `organization`                            | *string*                                  | :heavy_check_mark:                        | The name of the PlanetScale organization. | acme                                      |
| `database`                                | *string*                                  | :heavy_check_mark:                        | The name of the database in PlanetScale.  | payments                                  |
| `id`                                      | *string*                                  | :heavy_check_mark:                        | PlanetScale's ID for the database.        | x7k2p9qhd1mz                              |