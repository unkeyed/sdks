# DatabasesListDatabasesResponse

## Example Usage

```typescript
import { DatabasesListDatabasesResponse } from "@unkey/api/models/operations";

let value: DatabasesListDatabasesResponse = {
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

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `result`                                                                                                           | [components.V2DatabasesListDatabasesResponseBody](../../models/components/v2databaseslistdatabasesresponsebody.md) | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |