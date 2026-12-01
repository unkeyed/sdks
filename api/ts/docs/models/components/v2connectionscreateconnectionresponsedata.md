# V2ConnectionsCreateConnectionResponseData

## Example Usage

```typescript
import { V2ConnectionsCreateConnectionResponseData } from "@unkey/api/models/components";

let value: V2ConnectionsCreateConnectionResponseData = {
  connectionId: "conn_1234abcd",
};
```

## Fields

| Field                                                                     | Type                                                                      | Required                                                                  | Description                                                               | Example                                                                   |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `connectionId`                                                            | *string*                                                                  | :heavy_check_mark:                                                        | The id of the new connection. Use it with `connections.updateConnection`. | conn_1234abcd                                                             |