import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";
import getSiteData from "@/server/get-site-data";

export const postRouter = createTRPCRouter({
  getOG: protectedProcedure
    .input(z.object({ link: z.string() }))
    .query(async ({ input }) => {
      return await getSiteData(input.link);
    }),
});
