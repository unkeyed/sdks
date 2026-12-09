# AppConnectionEnvVars

The name of the environment variable that each deployment of the environment gets. Its value is the private hostname of the target app, unique to each deployment.


## Example Usage

```typescript
import { AppConnectionEnvVars } from "@unkey/api/models/components";

let value: AppConnectionEnvVars = {
  host: "PAYMENTS_HOST",
};
```

## Fields

| Field                                                                                                                                                                                        | Type                                                                                                                                                                                         | Required                                                                                                                                                                                     | Description                                                                                                                                                                                  | Example                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `host`                                                                                                                                                                                       | *string*                                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                                           | The variable with the hostname. `UNKEY`, `self`, and names that start with `UNKEY_` or `KUBERNETES_` are reserved. No variable or other connection of the environment can use the same name. | PAYMENTS_HOST                                                                                                                                                                                |