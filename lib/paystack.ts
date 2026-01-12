export async function initializePaystackPayment({
  email,
  amount,
  reference,
}: {
  email: string;
  amount: number; // in kobo
  reference: string;
}) {
  const res = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      amount,
      reference,
      currency: "NGN",
    }),
  });

  const data = await res.json();
  return data;
}
