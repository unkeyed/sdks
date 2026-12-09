# ConnectionsListConnectionsResponse

## Example Usage

```typescript
import { ConnectionsListConnectionsResponse } from "@unkey/api/models/operations";

let value: ConnectionsListConnectionsResponse = {
  result: {
    meta: {
      requestId: "req_123",
    },
    data: [],
    pagination: {
      cursor: "eyJrZXkiOiJrZXlfMTIzNCIsInRzIjoxNjk5Mzc4ODAwfQ==",
      hasMore: true,
    },
  },
};
```

## Fields

| Field                                                                                                                      | Type                                                                                                                       | Required                                                                                                                   | Description                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                                   | [components.V2ConnectionsListConnectionsResponseBody](../../models/components/v2connectionslistconnectionsresponsebody.md) | :heavy_check_mark:                                                                                                         | N/A                                                                                                                        |