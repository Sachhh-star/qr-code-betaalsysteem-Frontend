import { useState } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "./api.js";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();

    fetch(API_URL + "/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email: email, password: password }),
    })
      .then((response) => response.json())
      .then((json) => {
        if (json.token) {
          localStorage.setItem("token", json.token);
          localStorage.setItem("role", json.user.role);
          if (json.user.role === "beheerder") {
            navigate("/beheer");
          } else {
            navigate("/keuken");
          }
        } else {
          setError(json.message);
        }
      });
  }

  return (
    <main>
      <h1>Inloggen personeel</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">E-mailadres</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Wachtwoord</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Inloggen</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </main>
  );
}

export default LoginPage;
