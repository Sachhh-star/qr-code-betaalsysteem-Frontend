import { useState, useEffect } from "react";
import { Link } from "react-router";

function AdminPage() {
  const [categories, setCategories] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");
  const [tables, setTables] = useState([]);
  const [qr, setQr] = useState(null); 

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/menu")
      .then((response) => response.json())
      .then((json) => setCategories(json.data));
  }, [refresh]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/tables", {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.data) {
          setTables(json.data);
        }
      });
  }, [token]);

  function showQr(table) {
    fetch(`http://127.0.0.1:8000/api/tables/${table.id}/qr`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((response) => response.blob())
      .then((blob) => {
        setQr({ number: table.number, url: URL.createObjectURL(blob) });
      });
  }

  function toggleDish(dish) {
    fetch(`http://127.0.0.1:8000/api/dishes/${dish.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ is_available: !dish.is_available }),
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.data) {
          setRefresh(refresh + 1);
        } else {
          setError(json.message);
        }
      });
  }

  return (
    <main>
      <h1>Beheer</h1>
      {error && (
        <p role="alert">
          {error} <Link to="/login">Inloggen</Link>
        </p>
      )}
      <h2>Gerechten</h2>
      {categories.map((category) => (
        <section key={category.id}>
          <h3>{category.name}</h3>
          <ul>
            {category.dishes.map((dish) => (
              <li key={dish.id}>
                {dish.name}: {dish.is_available ? "beschikbaar" : "uitverkocht"}{" "}
                <button onClick={() => toggleDish(dish)}>
                  {dish.is_available
                    ? "Zet op uitverkocht"
                    : "Weer beschikbaar"}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2>QR-codes</h2>
      <ul>
        {tables.map((table) => (
          <li key={table.id}>
            Tafel {table.number}{" "}
            <button onClick={() => showQr(table)}>Toon QR-code</button>
          </li>
        ))}
      </ul>
      {qr && (
        <div>
          <img
            src={qr.url}
            alt={`QR-code van tafel ${qr.number}`}
            width="200"
          />
          <p>
            <a href={qr.url} download={`tafel-${qr.number}.svg`}>
              Download QR-code tafel {qr.number}
            </a>
          </p>
        </div>
      )}
    </main>
  );
}

export default AdminPage;
