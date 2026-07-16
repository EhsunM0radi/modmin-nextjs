"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { useState } from "react";

export function ZarinpalPayment() {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      const response = await axios.post("/api/zarinpal/request", {
        amount: 1000, // TODO: Get amount from props or state
        description: "Test payment",
      });
      window.location.href = response.data.paymentUrl;
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <Button onClick={handlePayment} disabled={loading}>
      {loading ? "Processing..." : "Pay with Zarinpal"}
    </Button>
  );
}
