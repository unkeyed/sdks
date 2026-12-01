# DatabaseSchema

The schema of the default branch.

## Example Usage

```typescript
import { DatabaseSchema } from "@unkey/api/models/components";

let value: DatabaseSchema = {
  tables: 14,
  updatedAt: 1762102800000,
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   | Example                                                                                                       |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `tables`                                                                                                      | *number*                                                                                                      | :heavy_check_mark:                                                                                            | How many tables the default branch has.                                                                       | 14                                                                                                            |
| `updatedAt`                                                                                                   | *number*                                                                                                      | :heavy_minus_sign:                                                                                            | When the schema last changed, as a Unix timestamp in milliseconds. Left out if PlanetScale doesn't report it. | 1762102800000                                                                                                 |