import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";
import getSiteData, { getSiteCoursy } from "@/server/get-site-data";
import { TRPCError } from "@trpc/server";
import isScriptIncluded from "@/server/check-script-import";

export const postRouter = createTRPCRouter({
  deneme: publicProcedure.query(async () => {
    const data = await getSiteCoursy("https://us.meeeshop.com/");

    return data;
  }),
  getOG: protectedProcedure
    .input(z.object({ link: z.string() }))
    .mutation(async ({ input }) => {
      try {
        return await getSiteData(input.link);
      } catch {
        throw new TRPCError({
          code: "BAD_REQUEST",
          cause:
            "Couldn't fetch given URL. Make sure you wrote a valid URL: https://yourdomain.com",
        });
      }
    }),
  calculateReach: protectedProcedure
    .input(z.object({ value: z.number().min(30) }))
    .query(async ({ input: { value } }) => {
      return {
        views: Math.floor(value * (value < 600 ? 108.32 : 87)),
        // clicks: value * (value < 600 ? 0.6 : 0.48),
      };
    }),
  checkScriptIncluded: protectedProcedure
    .input(z.object({ link: z.string() }))
    .mutation(async ({ input }) => {
      const isIncluded = await isScriptIncluded(input.link);

      if (!isIncluded) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          cause:
            "Couldn't find analytics script in your blog's link. Are you sure you copied the code after the <head> element? If yes, make sure you have published the latest version of your website live.",
        });
      }

      return { success: true };
    }),
  createPost: protectedProcedure
    .input(
      z.object({
        link: z.string(),
        title: z.string(),
        imgUrl: z.string(),
        budget: z.number().min(30),
      }),
    )
    .mutation(
      async ({
        input: { title, budget, imgUrl, link },
        ctx: { db, session },
      }) => {
        const user = await db.user.findUnique({
          where: {
            id: session.user.id,
          },
        });
        if (!user) {
          throw new TRPCError({
            code: "INTERNAL_SERVER_ERROR",
            cause: "User not found",
          });
        }

        if (budget > user.credit) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            cause:
              "Your remaining credit is insufficient for the budget you set.",
          });
        }

        // const analyticsDefault = JSON.stringify({
        //   value: 0,
        //   lastUpdated: new Date().getTime(),
        // });

        const post = await db.post.create({
          data: {
            title,
            link,
            imgUrl,
            budget,
            // views: analyticsDefault,
            // clicks: analyticsDefault,
            userId: session.user.id,
          },
        });

        await db.user.update({
          where: {
            id: user.id,
          },
          data: {
            credit: {
              decrement: budget,
            },
          },
        });

        return { id: post.id };
      },
    ),
});
