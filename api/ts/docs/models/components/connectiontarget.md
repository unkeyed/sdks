# ConnectionTarget

Which deployment of the target app the connection reaches.

## Example Usage

```typescript
import { ConnectionTarget } from "@unkey/api/models/components";

let value: ConnectionTarget = {
  type: "environment",
  environmentId: "env_1234abcd",
};
```

## Fields

| Field                                                                                                     | Type                                                                                                      | Required                                                                                                  | Description                                                                                               | Example                                                                                                   |
| --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                    | [components.ConnectionTargetType](../../models/components/connectiontargettype.md)                        | :heavy_check_mark:                                                                                        | Automatic environment selection or an explicit target environment.                                        |                                                                                                           |
| `environmentId`                                                                                           | *string*                                                                                                  | :heavy_minus_sign:                                                                                        | The environment of the target app that the connection reaches. Present only when `type` is `environment`. | env_1234abcd                                                                                              |