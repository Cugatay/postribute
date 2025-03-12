import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const userRouter = createTRPCRouter({
  getCredits: protectedProcedure.query(async ({ ctx: { db, session } }) => {
    const user = await db.user.findUnique({ where: { id: session.user.id } });
    if (!user) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        cause: "User not found",
      });
    }

    return user.credit;
  }),
});
