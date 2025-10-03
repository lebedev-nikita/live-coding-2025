import { initTRPC } from "@trpc/server";
import delay from "delay";
import z from "zod";

const { router, procedure } = initTRPC.create();

export const appRouter = router({
  hello: procedure
    .input(
      z.object({
        name: z.string(),
      })
    )
    .query(async ({ input }) => {
      await delay(1000 * Math.random());
      return {
        message: `Hello ${input.name}!`,
        success: true,
      };
    }),

  hello2: procedure
    .input(
      z.object({
        name: z.string(),
      })
    )
    .query(({ input }) => {
      return {
        message: `Hello ${input.name}!`,
        success: true,
      };
    }),
});

export type AppRouter = typeof appRouter;
