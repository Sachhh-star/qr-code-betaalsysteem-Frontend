import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { API_URL } from "./api.js";
import logo from "./assets/logo.png";

function App() {
  const [categories, setCategories] = useState([]);
  const [order, setOrder] = useState([]);
  const { qrToken } = useParams();
  const [table, setTable] = useState(null);
  const [tableError, setTableError] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [orderError, setOrderError] = useState("");
  const [activeCategory, setActiveCategory] = useState(null);
  const [payAtCashier, setPayAtCashier] = useState(false);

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
    fetch(`${API_URL}/api/orders/${placedOrder.id}/checkout`, {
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

    fetch(API_URL + "/api/orders", {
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
    fetch(API_URL + "/api/menu")
      .then((response) => response.json())
      .then((json) => {
        setCategories(json.data);
        setActiveCategory(json.data[0].id);
      });
  }, []);

  useEffect(() => {
    fetch(`${API_URL}/api/tables/${qrToken}`)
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
      <main className="gast">
        <header className="kop">
          <img className="logo" src={logo} alt="Logo van Yummy Food" />
          <h1>Menukaart</h1>
        </header>
        {table && <p className="tafel">Tafel {table.number}</p>}
        <nav className="categorieen">
          {categories.map((category) => (
            <button
              key={category.id}
              className={category.id === activeCategory ? "actief" : ""}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </nav>
        {categories
          .filter((category) => category.id === activeCategory)
          .map((category) => (
            <section key={category.id}>
              <h2>{category.name}</h2>

              {category.dishes.map((dish) => (
                <article
                  key={dish.id}
                  className={dish.is_available ? "kaart" : "kaart uitverkocht"}
                >
                  <h3>{dish.name}</h3>
                  <p>{dish.description}</p>
                  <p className="prijs">€ {dish.price}</p>
                  <p className="allergenen">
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

        <section className="bestelling">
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
          <p className="totaal">Totaal: € {total.toFixed(2)}</p>
        </section>
        <button
          className="breed"
          onClick={sendOrder}
          disabled={order.length === 0}
        >
          Bestellen
        </button>

        {orderError && <p role="alert">{orderError}</p>}

        {placedOrder && (
          <p role="status">
            Je bestelling is verstuurd! Bestelnummer {placedOrder.id}, totaal €{Number(placedOrder.total_price).toFixed(2)}
          </p>
        )}
        {placedOrder && (
          <button className="breed" onClick={payOrder}>
            Nu betalen
          </button>
        )}
        {placedOrder && (
          <button className="breed" onClick={() => setPayAtCashier(true)}>
            Betaal bij de kassa € {Number(placedOrder.total_price).toFixed(2)}
          </button>
        )}
        {payAtCashier && (
          <p>Je kunt betalen bij de kassa. Noem daar je tafelnummer.</p>
        )}
      </main>
    </>
  );
}

export default App;
