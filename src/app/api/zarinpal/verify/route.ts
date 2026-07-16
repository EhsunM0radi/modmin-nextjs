import { NextResponse } from "next/server";
import axios from "axios";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const authority = searchParams.get("Authority");
  const status = searchParams.get("Status");

  // TODO: Replace with your actual Zarinpal merchant ID
  const merchant_id = "YOUR_ZARINPAL_MERCHANT_ID";
  const amount = 1000; // TODO: Get amount from session or database

  if (status === "OK") {
    try {
      const response = await axios.post(
        "https://api.zarinpal.com/pg/v4/payment/verify.json",
        {
          merchant_id,
          authority,
          amount,
        }
      );

      if (response.data.data.code === 100) {
        // Payment was successful
        // TODO: Update user's subscription status in the database
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_HOST_URL}/payment/success`);
      } else {
        // Payment was not successful
        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_HOST_URL}/payment/error`);
      }
    } catch (error) {
      console.error(error);
      return NextResponse.redirect(`${process.env.NEXT_PUBLIC_HOST_URL}/payment/error`);
    }
  } else {
    // Payment was canceled by the user
    return NextResponse.redirect(`${process.env.NEXT_PUBLIC_HOST_URL}/payment/canceled`);
  }
}
