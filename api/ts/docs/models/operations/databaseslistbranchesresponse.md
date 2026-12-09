# DatabasesListBranchesResponse

## Example Usage

```typescript
import { DatabasesListBranchesResponse } from "@unkey/api/models/operations";

let value: DatabasesListBranchesResponse = {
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

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                         | [components.V2DatabasesListBranchesResponseBody](../../models/components/v2databaseslistbranchesresponsebody.md) | :heavy_check_mark:                                                                                               | N/A                                                                                                              |