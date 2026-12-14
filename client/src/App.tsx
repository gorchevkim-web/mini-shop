import { useEffect, useState } from "react";
import { API_URL } from "./api";

function App() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/api/hello`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server answered ${res.status}`);
        return res.json();
      })
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>Mini Shop</h1>
      {error ? (
        <p style={{ color: "crimson" }}>Could not reach the API: {error}</p>
      ) : (
        <p>API says: {message}</p>
      )}
    </main>
  );
}

export default App;