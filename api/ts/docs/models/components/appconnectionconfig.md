# AppConnectionConfig

How an environment connects to another app of the project over private networking.

## Example Usage

```typescript
import { AppConnectionConfig } from "@unkey/api/models/components";

let value: AppConnectionConfig = {
  envVars: {
    host: "PAYMENTS_HOST",
  },
  target: {
    type: "automatic",
    environmentId: "env_1234abcd",
  },
};
```

## Fields

| Field                                                                                                                                                               | Type                                                                                                                                                                | Required                                                                                                                                                            | Description                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `envVars`                                                                                                                                                           | [components.AppConnectionEnvVars](../../models/components/appconnectionenvvars.md)                                                                                  | :heavy_check_mark:                                                                                                                                                  | The name of the environment variable that each deployment of the environment gets. Its value is the private hostname of the target app, unique to each deployment.<br/> |
| `target`                                                                                                                                                            | [components.ConnectionTarget](../../models/components/connectiontarget.md)                                                                                          | :heavy_check_mark:                                                                                                                                                  | Which deployment of the target app the connection reaches.                                                                                                          |