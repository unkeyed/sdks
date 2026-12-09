# V2DeploymentsListDeploymentsResponseBody

## Example Usage

```typescript
import { V2DeploymentsListDeploymentsResponseBody } from "@unkey/api/models/components";

let value: V2DeploymentsListDeploymentsResponseBody = {
  meta: {
    requestId: "req_123",
  },
  data: [
    {
      id: "d_1234abcd",
      status: "ready",
      isCurrent: true,
      environment: "production",
      app: "payments-api",
      project: "acme",
      git: {
        commitSha: "9f2c1a7d3b",
        branch: "main",
        commitMessage: "fix: retry on 429",
        commitTimestamp: 1704067100000,
        author: {
          handle: "octocat",
          avatarUrl: "https://avatars.githubusercontent.com/u/583231",
        },
        prNumber: 412,
        forkRepository: "octocat/payments-api",
      },
      docker: {
        image: "ghcr.io/acme/api:v1.2.3",
        resolvedImage:
          "ghcr.io/acme/api@sha256:3f1d9c0b7e2a4c8f5b6d1e0a9c8b7f6e5d4c3b2a1f0e9d8c7b6a5f4e3d2c1b0a",
      },
      trigger: {
        via: "github",
        actor: {
          type: "github",
          id: "octocat",
        },
      },
      availableActions: [
        "stop",
      ],
      regions: [
        "us-east-1",
        "eu-west-1",
      ],
      error: {
        code: "no_schedulable_regions",
        step: "deploying",
        message:
          "No schedulable regions configured. Please configure at least one schedulable region before deploying.",
      },
      issues: [
        {
          type: "crash_loop",
          time: 1704067260000,
          message:
            "Your app used more memory than its limit and keeps stopping, so Unkey waits longer before each restart. Check its memory usage, or raise the limit.",
          meta: {
            reason: "out_of_memory",
            exitCode: 137,
            restartCount: 12,
          },
        },
      ],
      finishedAt: 1704067260000,
      domains: [
        "kebap-app.unkey.app",
      ],
      runtime: {
        vCpus: 0.25,
        memoryMib: 256,
        storageMib: 0,
        port: 8080,
        command: [
          "node",
          "server.js",
        ],
        shutdownSignal: "SIGTERM",
        upstreamProtocol: "http1",
        ingressMode: "public",
        healthcheck: {
          method: "GET",
          path: "/healthz",
          intervalSeconds: 10,
          timeoutSeconds: 2,
          failureThreshold: 3,
          initialDelaySeconds: 5,
        },
      },
      createdAt: 1704067200000,
      updatedAt: 1704153600000,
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
| `data`                                                                                                                                                                                                                                                          | [components.Deployment](../../models/components/deployment.md)[]                                                                                                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                              | Array of deployments, ordered newest first.                                                                                                                                                                                                                     |
| `pagination`                                                                                                                                                                                                                                                    | [components.Pagination](../../models/components/pagination.md)                                                                                                                                                                                                  | :heavy_check_mark:                                                                                                                                                                                                                                              | Pagination metadata for list endpoints. Provides information necessary to traverse through large result sets efficiently using cursor-based pagination.                                                                                                         |