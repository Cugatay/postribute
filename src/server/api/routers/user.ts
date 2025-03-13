import { z } from "zod";
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import validator from "validator";

export const userRouter = createTRPCRouter({
  subscribeToNewsletter: publicProcedure
    .input(z.object({ email: z.string().refine(validator.isEmail) }))
    .mutation(async ({ input, ctx: { db } }) => {
      await db.newsletterMail.create({
        data: {
          email: input.email,
        },
      });

      return { success: true };
    }),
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
  getAddresses: protectedProcedure.query(async ({ ctx: { db, session } }) => {
    return await db.address.findMany({
      where: {
        userId: session.user.id,
      },
    });
  }),
  createAddress: protectedProcedure
    .input(
      z.object({
        addressName: z.string(),
        userName: z.string(),
        phone: z.string(),
        address: z.string(),
      }),
    )
    .mutation(async ({ input, ctx: { db, session } }) => {
      const addressExists = await db.address.findUnique({
        where: {
          userId: session.user.id,
          addressName: input.addressName,
        },
      });
      if (addressExists) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          cause: "You already have an address with same name",
        });
      }

      const newAddress = await db.address.create({
        data: {
          ...input,
          userId: session.user.id,
        },
      });

      return { id: newAddress.id };
    }),
});
