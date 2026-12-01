# V2ConnectionsDeleteConnectionRequestBody

## Example Usage

```typescript
import { V2ConnectionsDeleteConnectionRequestBody } from "@unkey/api/models/components";

let value: V2ConnectionsDeleteConnectionRequestBody = {
  connectionId: "conn_1234abcd",
};
```

## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     | Example                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `connectionId`                                                                                  | *string*                                                                                        | :heavy_check_mark:                                                                              | The id of the connection, from `connections.listConnections` or `connections.createConnection`. | conn_1234abcd                                                                                   |