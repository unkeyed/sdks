# V2ConnectionsCreateConnectionRequestBody

## Example Usage

```typescript
import { V2ConnectionsCreateConnectionRequestBody } from "@unkey/api/models/components";

let value: V2ConnectionsCreateConnectionRequestBody = {
  project: "proj_1234abcd",
  resourceId: "proj_1234abcd",
  resourceType: "planetscale_database",
  app: "proj_1234abcd",
  environment: "proj_1234abcd",
  config: {
    planetscaleDatabase: {
      branch: "b4n8w2yc6rtv",
      envVars: {
        url: "PAYMENTS_URL",
        unpooledUrl: "PAYMENTS_UNPOOLED_URL",
        replicaUrl: "PAYMENTS_REPLICA_URL",
      },
    },
    app: {
      envVars: {
        host: "PAYMENTS_HOST",
      },
      target: {
        type: "automatic",
        environmentId: "env_1234abcd",
      },
    },
  },
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          | Example                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `project`                                                                                                                            | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `resourceId`                                                                                                                         | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `resourceType`                                                                                                                       | [components.ConnectionResourceType](../../models/components/connectionresourcetype.md)                                               | :heavy_check_mark:                                                                                                                   | The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking. | planetscale_database                                                                                                                 |
| `app`                                                                                                                                | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `environment`                                                                                                                        | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `config`                                                                                                                             | *components.ConnectionConfigUnion*                                                                                                   | :heavy_check_mark:                                                                                                                   | The config of a connection. It has exactly one member, named after the type of the resource.                                         |                                                                                                                                      |