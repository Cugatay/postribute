import { env } from "@/env";
import crypto from "crypto";

const paytrError = new Response("error", {
  status: 400,
  headers: {
    "Access-Control-Allow-Origin": "*",
    // "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Methods": "POST",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  },
});

export async function POST(request: Request) {
  console.log("got request");
  console.log("handling form data");
  const form = await request.formData();
  const res = {
    merchant_oid: form.get("merchant_oid"),
    status: form.get("status"),
    total_amount: form.get("total_amount"),
    hash: form.get("hash"),
  };

  console.log("res:");
  console.log(res);
  console.log("will try to parse json");
  const resJSON = (await request.json()) as {
    merchant_oid: string;
    status: string;
    total_amount: string;
    hash: string;
  };
  console.log("success:");
  console.log(resJSON);
  return paytrError;

  // const res = (await request.json()) as {
  //   merchant_oid: string;
  //   status: string;
  //   total_amount: string;
  //   hash: string;
  // };

  // console.log("-------------");
  // console.log("PayTR Callback Request, res is:");
  // console.log({ res });
  //
  // const paytr_token =
  //   res.merchant_oid + env.PAYTR_MERCHANT_SALT + res.status + res.total_amount;
  //
  // const token = crypto
  //   .createHmac("sha256", env.PAYTR_MERCHANT_KEY)
  //   .update(paytr_token)
  //   .digest("base64");
  //
  // if (token != res.hash || res.status !== "success") {
  //   console.log("returning error from PayTR");
  //   return paytrError;
  // }
  //
  // console.log("returning success from PayTR");
  // return new Response("OK", {
  //   status: 200,
  //   headers: {
  //     "Access-Control-Allow-Origin": "*",
  //     // "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  //     "Access-Control-Allow-Methods": "POST",
  //     "Access-Control-Allow-Headers": "Content-Type, Authorization",
  //   },
  // });
}
