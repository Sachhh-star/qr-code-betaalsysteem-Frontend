import { useState, useEffect } from "react";
import { Link } from "react-router";
import echo from "./echo";
import { API_URL } from "./api.js";

const nextStatus = {
  nieuw: "in_bereiding",
  in_bereiding: "klaar",
  klaar: "uitgeserveerd",
};

const buttonText = {
  nieuw: "Start bereiding",
  in_bereiding: "Klaar",
  klaar: "Uitgeserveerd",
};

function KitchenPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(API_URL + "/api/orders", {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.data) {
          setOrders(json.data);
        } else {
          setError(json.message);
        }
      });
  }, [token, refresh]);

useEffect(() => {
    echo.channel("kitchen").listen(".order.changed", () =>{
        setRefresh((oud) => oud + 1);
    });
    return () => echo.leave("kitchen");  
}, []);

  function changeStatus(order) {
    fetch( `${API_URL}/api/orders/${order.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus[order.status] }),
    }).then(() => setRefresh(refresh + 1));
  }

  return (
    <main>
      <h1>Keuken</h1>
      {error && (
        <p role="alert">
          {error} <Link to="/login">Inloggen</Link>
        </p>
      )}
      {orders.length === 0 && !error && <p>Geen open bestellingen</p>}
      {orders.map((order) => (
        <article key={order.id}>
          <h2>
            Tafel {order.table_number} – bestelling {order.id}
          </h2>
          <p>Status: {order.status}</p>
          <ul>
            {order.items.map((item, index) => (
              <li key={index}>
                {item.quantity}x {item.name}
                {item.note && <em> ({item.note})</em>}
                {item.allergens.length > 0 && (
                  <strong> Allergenen: {item.allergens.join(", ")}</strong>
                )}
              </li>
            ))}
          </ul>
          <button onClick={() => changeStatus(order)}>
            {buttonText[order.status]}
          </button>
        </article>
      ))}
    </main>
  );
}

export default KitchenPage;