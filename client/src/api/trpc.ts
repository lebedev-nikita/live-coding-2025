import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";
import type { AppRouter } from "../../../server/src/api/trpc";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:3000";

export const client = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: `${SERVER_URL}/trpc`,
    }),
  ],
});
