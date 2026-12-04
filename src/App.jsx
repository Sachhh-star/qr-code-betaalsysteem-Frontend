import { useState, useEffect } from "react";

function App() {
  const [categories, setCategories] = useState([]);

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
          <h2 key={category.id}> {category.name}</h2>
        ))}
      </main>
    </>
  );
}

export default App;
