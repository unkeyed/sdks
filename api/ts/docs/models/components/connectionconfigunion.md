# ConnectionConfigUnion

The config of a connection. It has exactly one member, named after the type of the resource.


## Supported Types

### `components.ConnectionConfig1`

```typescript
const value: components.ConnectionConfig1 = {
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
};
```

### `components.ConnectionConfig2`

```typescript
const value: components.ConnectionConfig2 = {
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
};
```

