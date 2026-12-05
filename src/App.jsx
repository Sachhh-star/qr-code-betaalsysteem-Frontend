import { useState, useEffect } from "react";

function App() {
  const [categories, setCategories] = useState([]);
  const [order, setOrder] = useState([]);

  function addToOrder(dish) {
    setOrder([...order, dish]);
  }

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/menu")
      .then((response) => response.json())
      .then((json) => setCategories(json.data));
  }, []);

  return (
    <>
      <main>
        <h1>Menukaart</h1>
        {categories.map((category) => (
          <section key={category.id}>
            <h2>{category.name}</h2>

            {category.dishes.map((dish) => (
              <article key={dish.id}>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
                <p>€ {dish.price}</p>
                <p>Allergenen: {dish.allergens.length > 0 ? dish.allergens.join(", ") : "geen"}</p>
                <button onClick={() => addToOrder(dish)}>+</button>
              </article>
            ))}
          </section>
        ))}

        <p>In je bestelling: {order.length} gerechten</p>
      </main>
    </>
  );
}

export default App;
