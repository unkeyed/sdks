# V2DatabasesCreateBranchResponseData

## Example Usage

```typescript
import { V2DatabasesCreateBranchResponseData } from "@unkey/api/models/components";

let value: V2DatabasesCreateBranchResponseData = {
  branch: "q1z5m7kd3hpx",
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        | Example                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `branch`                                                                                                                           | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | PlanetScale's id for the new branch. Pass it as `config.planetscaleDatabase.branch` when you connect an environment to the branch. | q1z5m7kd3hpx                                                                                                                       |