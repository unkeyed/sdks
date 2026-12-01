# DatabaseBranches

The branches of the database.

## Example Usage

```typescript
import { DatabaseBranches } from "@unkey/api/models/components";

let value: DatabaseBranches = {
  default: "main",
  count: 2,
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          | Example                                              |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `default`                                            | *string*                                             | :heavy_check_mark:                                   | The name of the branch that new branches start from. | main                                                 |
| `count`                                              | *number*                                             | :heavy_check_mark:                                   | How many branches the database has.                  | 2                                                    |