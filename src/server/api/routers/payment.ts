import { z } from "zod";
import bcrypt from "bcrypt";

import { createTRPCRouter, protectedProcedure } from "@/server/api/trpc";
import { TRPCError } from "@trpc/server";

export const authRouter = createTRPCRouter({
  getIframeToken: protectedProcedure
    .input(
      z.object({
        addressId: z.string(),
        credit: z.number().min(1),
      }),
    )
    .mutation(async ({ ctx: { db, session, headers }, input }) => {
      // merchant_id: merchant_id,
      // merchant_key: merchant_key,
      // merchant_salt: merchant_salt,
      // merchant_oid: merchant_oid,
      // merchant_ok_url: merchant_ok_url,
      // merchant_fail_url: merchant_fail_url,
      // user_basket: user_basket,
      // timeout_limit: timeout_limit,
      // debug_on: debug_on,
      // test_mode: test_mode,
      // lang: lang,
      // no_installment: no_installment,
      // max_installment: max_installment,
      // currency: currency,
      // paytr_token: token,

      const address = await db.address.findUnique({
        where: {
          id: input.addressId,
        },
      });

      if (!address) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          cause: "Address is not found",
        });
      }

      const email = session.user.email;
      const user_name = address.userName;
      const user_phone = address.phone;
      const user_address = address.address;
      const payment_amount = input.credit * 100;
      const user_ip = headers.get("x-forwarded-for");

      console.log({
        email,
        user_name,
        user_phone,
        user_address,
        payment_amount,
        user_ip,
      });
    }),
});
