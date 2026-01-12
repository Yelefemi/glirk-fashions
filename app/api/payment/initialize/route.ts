import {NextResponse} from "next/server";
import { initializePaystackPayment } from "@/lib/paystack";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
  try {
    const { email, amount } = await req.json();

    if (!email || !amount) {
      return NextResponse.json(
        { error: "Email and amount are required" },
        { status: 400 }
      );
    }

    // Paystack expects amount in kobo
    const amountInKobo = amount * 100;

    const reference = `GLIRK_${randomUUID()}`;

    const paystackResponse = await initializePaystackPayment({
      email,
      amount: amountInKobo,
      reference,
    });

    if (!paystackResponse.status) {
      return NextResponse.json(
        { error: "Payment initialization failed" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      paymentUrl: paystackResponse.data.authorization_url,
      reference,
    });
  } catch (error) {
    console.error("Payment init error:", error);
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}
