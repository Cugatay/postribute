import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { z } from "zod";

export const pageRouter = createTRPCRouter({
  getDashboard: protectedProcedure.query(async ({ ctx: { db, session } }) => {
    const posts = await db.post.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        analytics: {
          select: {
            clicks: true,
            views: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return posts;
  }),
  getPost: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx: { db, session } }) => {
      return await db.post.findUnique({
        where: {
          id: input.id,
          userId: session.user.id,
        },
        include: {
          analytics: {
            select: {
              clicks: true,
              views: true,
            },
          },
        },
      });
    }),
});
