# DatabaseBranchReplicas

The replicas of the branch.

## Example Usage

```typescript
import { DatabaseBranchReplicas } from "@unkey/api/models/components";

let value: DatabaseBranchReplicas = {
  enabled: true,
  readOnly: false,
};
```

## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  | Example                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `enabled`                                                    | *boolean*                                                    | :heavy_check_mark:                                           | Whether the branch has high availability replicas.           | true                                                         |
| `readOnly`                                                   | *boolean*                                                    | :heavy_check_mark:                                           | Whether the branch has extra replicas that serve only reads. | false                                                        |