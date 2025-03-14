import { z } from "zod";
import bcrypt from "bcrypt";

import {
  createTRPCRouter,
  // protectedProcedure,
  publicProcedure,
} from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";
import validator from "validator";

export const authRouter = createTRPCRouter({
  signUpWithCredentials: publicProcedure
    .input(
      z.object({
        email: z.string().refine(validator.isEmail),
        name: z.string().min(4),
        password: z.string().min(8),
      }),
    )
    .mutation(async ({ ctx: { db }, input }) => {
      const isExists = await db.user.count({ where: { email: input.email } });

      if (isExists) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          cause: "Email already exists",
        });
      }

      const saltRounds = 10;
      const passHash = await bcrypt.hash(input.password, saltRounds);

      await db.user.create({
        data: {
          name: input.name,
          email: input.email,
          password: passHash,
        },
      });

      return { success: true };

      // create account?
      // --> userId: user.id
      // --> type: credentials
      // --> provider: credentials
      // --> providerAccountId: user.id
    }),
});
