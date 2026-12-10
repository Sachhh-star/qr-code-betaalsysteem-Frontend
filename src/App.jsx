import { useState, useEffect } from "react";
import { useParams } from "react-router";

function App() {
  const [categories, setCategories] = useState([]);
  const [order, setOrder] = useState([]);
  const { qrToken } = useParams();
  const [table, setTable] = useState(null);
  const [tableError, setTableError] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [orderError, setOrderError] = useState("");

  function addToOrder(dish) {
    setOrder([...order, dish]);
  }

  function removeFromOrder(dish) {
    const index = order.findIndex((item) => item.id === dish.id);
    setOrder(order.filter((item, i) => i !== index));
  }

  const total = order.reduce((sum, dish) => sum + Number(dish.price), 0);

  function countInOrder(dish) {
    return order.filter((item) => item.id === dish.id).length;
  }

  const allDishes = categories.flatMap((category) => category.dishes);
  const orderedDishes = allDishes.filter((dish) => countInOrder(dish) > 0);

  function payOrder() {
    fetch(`http://127.0.0.1:8000/api/orders/${placedOrder.id}/checkout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ qr_token: qrToken }),
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.data) {
          window.location.href = json.data.checkout_url;
        } else {
          setOrderError(json.message);
        }
      });
  }

  function sendOrder() {
    const items = orderedDishes.map((dish) => ({
      dish_id: dish.id,
      quantity: countInOrder(dish),
    }));

    fetch("http://127.0.0.1:8000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ qr_token: qrToken, items: items }),
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.data) {
          setPlacedOrder(json.data);
          setOrder([]);
          setOrderError("");
        } else {
          setOrderError(json.message);
        }
      });
  }

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/menu")
      .then((response) => response.json())
      .then((json) => setCategories(json.data));
  }, []);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/tables/${qrToken}`)
      .then((response) => {
        if (!response.ok) throw new Error("Onbekende tafel");
        return response.json();
      })
      .then((json) => setTable(json.data))
      .catch(() => setTableError(true));
  }, [qrToken]);

  if (tableError) {
    return (
      <main>
        <h1>Menukaart</h1>
        <p role="alert">Deze QR-code is niet geldig</p>
      </main>
    );
  }

  return (
    <>
      <main>
        <h1>Menukaart</h1>
        {table && <p>Tafel {table.number}</p>}
        {categories.map((category) => (
          <section key={category.id}>
            <h2>{category.name}</h2>

            {category.dishes.map((dish) => (
              <article
                key={dish.id}
                className={dish.is_available ? "" : "uitverkocht"}
              >
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <p>€ {dish.price}</p>
                <p>
                  Allergenen:{" "}
                  {dish.allergens.length > 0
                    ? dish.allergens.join(", ")
                    : "geen"}
                </p>
                {dish.is_available && (
                  <button
                    aria-label={`${dish.name} toevoegen`}
                    onClick={() => addToOrder(dish)}
                  >
                    +
                  </button>
                )}
                {!dish.is_available && (
                  <p>
                    <strong>Uitverkocht</strong>
                  </p>
                )}
              </article>
            ))}
          </section>
        ))}

        <section>
          <h2>Je bestelling</h2>
          <ul>
            {orderedDishes.map((dish) => (
              <li key={dish.id}>
                {countInOrder(dish)}x {dish.name} €{" "}
                {(countInOrder(dish) * Number(dish.price)).toFixed(2)}
                <button
                  aria-label={`Eén ${dish.name} minder`}
                  onClick={() => removeFromOrder(dish)}
                >
                  –
                </button>
                <button
                  aria-label={`Eén ${dish.name} meer`}
                  onClick={() => addToOrder(dish)}
                >
                  +
                </button>
              </li>
            ))}
          </ul>
        </section>
        <p>In je bestelling: {order.length} gerechten</p>
        <p>Totaal: € {total.toFixed(2)}</p>
        <button onClick={sendOrder} disabled={order.length === 0}>
          Bestellen
        </button>
        {orderError && <p role="alert">{orderError}</p>}
        {placedOrder && (
          <p role="status">
            Je bestelling is verstuurd! Bestelnummer {placedOrder.id}, totaal €{" "}
            {placedOrder.total_price}
          </p>
        )}
        {placedOrder && <button onClick={payOrder}>Betalen</button>}
      </main>
    </>
  );
}

export default App;
