# V2DatabasesListBranchesResponseBody

## Example Usage

```typescript
import { V2DatabasesListBranchesResponseBody } from "@unkey/api/models/components";

let value: V2DatabasesListBranchesResponseBody = {
  meta: {
    requestId: "req_123",
  },
  data: [
    {
      id: "b4n8w2yc6rtv",
      name: "main",
      production: true,
      ready: true,
      cluster: {
        size: "PS_10_AWS_ARM",
        replicas: {
          enabled: true,
          readOnly: false,
        },
      },
      safeMigrations: true,
    },
  ],
  pagination: {
    cursor: "eyJrZXkiOiJrZXlfMTIzNCIsInRzIjoxNjk5Mzc4ODAwfQ==",
    hasMore: true,
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                           | Type                                                                                                                                                                                                                                                            | Required                                                                                                                                                                                                                                                        | Description                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `meta`                                                                                                                                                                                                                                                          | [components.Meta](../../models/components/meta.md)                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                              | Metadata object included in every API response. This provides context about the request and is essential for debugging, audit trails, and support inquiries. The `requestId` is particularly important when troubleshooting issues with the Unkey support team. |
| `data`                                                                                                                                                                                                                                                          | [components.DatabaseBranch](../../models/components/databasebranch.md)[]                                                                                                                                                                                        | :heavy_check_mark:                                                                                                                                                                                                                                              | One page of the branches of the database, in the order PlanetScale lists them.                                                                                                                                                                                  |
| `pagination`                                                                                                                                                                                                                                                    | [components.Pagination](../../models/components/pagination.md)                                                                                                                                                                                                  | :heavy_check_mark:                                                                                                                                                                                                                                              | Pagination metadata for list endpoints. Provides information necessary to traverse through large result sets efficiently using cursor-based pagination.                                                                                                         |