import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  const { amount, description } = await req.json();

  // TODO: Replace with your actual Zarinpal merchant ID
  const merchant_id = "YOUR_ZARINPAL_MERCHANT_ID";
  const callback_url = `${process.env.NEXT_PUBLIC_HOST_URL}/api/zarinpal/verify`;

  try {
    const response = await axios.post(
      "https://api.zarinpal.com/pg/v4/payment/request.json",
      {
        merchant_id,
        amount,
        callback_url,
        description,
      }
    );

    if (response.data.data.authority) {
      const paymentUrl = `https://www.zarinpal.com/pg/StartPay/${response.data.data.authority}`;
      return NextResponse.json({ paymentUrl });
    } else {
      return NextResponse.json(
        { error: "Failed to get payment URL" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
