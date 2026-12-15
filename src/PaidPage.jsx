import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { API_URL } from "./api.js";


function PaidPage() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [payment, setPayment] = useState(null);

  useEffect(() => {
    fetch( `${API_URL}/api/payments/verify?session_id=${sessionId}`)
      .then((response) => response.json())
      .then((json) => setPayment(json.data));
  }, [sessionId]);

  if (!payment) {
    return (
      <main>
        <p>Betaling controleren...</p>
      </main>
    );
  }

  return (
    <main>
      <h1>
        {payment.status === "betaald"
          ? "Bedankt! Je hebt betaald "
          : "We hebben je betaling nog niet ontvangen"}
      </h1>
      <p>
        Bestelnummer {payment.order_id}, bedrag € {payment.amount}
      </p>
    </main>
  );
}

export default PaidPage;