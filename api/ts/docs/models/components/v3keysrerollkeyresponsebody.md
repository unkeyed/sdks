# V3KeysRerollKeyResponseBody

## Example Usage

```typescript
import { V3KeysRerollKeyResponseBody } from "@unkey/api/models/components";

let value: V3KeysRerollKeyResponseBody = {
  meta: {
    requestId: "req_123",
  },
  data: {
    keyId: "key_2cGKbMxRyIzhCxo1Idjz8q",
    key: "prod_YE7v2brAunkeyv1cku15QLLCCLCmFt3FZnvJsaTXmpbcLJkoySS1GTSGh",
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                           | Type                                                                                                                                                                                                                                                            | Required                                                                                                                                                                                                                                                        | Description                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `meta`                                                                                                                                                                                                                                                          | [components.Meta](../../models/components/meta.md)                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                              | Metadata object included in every API response. This provides context about the request and is essential for debugging, audit trails, and support inquiries. The `requestId` is particularly important when troubleshooting issues with the Unkey support team. |
| `data`                                                                                                                                                                                                                                                          | [components.V3KeysRerollKeyResponseData](../../models/components/v3keysrerollkeyresponsedata.md)                                                                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                              | N/A                                                                                                                                                                                                                                                             |