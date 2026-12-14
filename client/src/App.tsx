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
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-4xl font-bold text-slate-900">Mini Shop</h1>
      {error ? (
        <p className="mt-4 rounded-lg bg-red-50 p-3 text-red-700">
          Could not reach the API: {error}
        </p>
      ) : (
        <p className="mt-4 rounded-lg bg-emerald-50 p-3 text-emerald-700">
          API says: {message}
        </p>
      )}
    </main>
  );
}

export default App;