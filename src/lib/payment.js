
export const checkoutVerify = async (sessionId) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_KEY}/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ sessionId }),
  });

  return response.json();
};


