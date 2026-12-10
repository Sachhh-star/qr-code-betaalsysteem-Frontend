import { useState, useEffect } from "react";
import { Link } from "react-router";

function AdminPage() {
  const [categories, setCategories] = useState([]);
  const [refresh, setRefresh] = useState(0);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/menu")
      .then((response) => response.json())
      .then((json) => setCategories(json.data));
  }, [refresh]);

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
                  {dish.is_available ? "Zet op uitverkocht" : "Weer beschikbaar"}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}

export default AdminPage;