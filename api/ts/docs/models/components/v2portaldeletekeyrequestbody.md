# V2PortalDeleteKeyRequestBody

## Example Usage

```typescript
import { V2PortalDeleteKeyRequestBody } from "@unkey/api/models/components";

let value: V2PortalDeleteKeyRequestBody = {
  keyId: "key_2cGKbMxRyIzhCxo1Idjz8q",
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            | Example                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `keyId`                                                                                                                                | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | The database identifier of the key to delete, as returned by `portal.listKeys`.<br/>The key must belong to the portal session's end user.<br/> | key_2cGKbMxRyIzhCxo1Idjz8q                                                                                                             |