import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import FormField from "../components/FormField";
import { validateEmail } from "../lib/validation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [done, setDone] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // stop the browser from reloading the page
    const next = {
      email: validateEmail(email),
      password: password ? "" : "Enter your password",
    };
    setErrors(next);
    setDone(false);
    if (!next.email && !next.password) {
      // Phase 5 will send the email and password to the server here.
      setDone(true);
    }
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold text-slate-900">Login</h1>
      <p className="mt-1 text-sm text-slate-500">Welcome back. Sign in to see your orders.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
        />
        <FormField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700"
        >
          Login
        </button>
      </form>

      {done && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800" role="status">
          The form is valid. Real login with the server comes in Phase 5.
        </p>
      )}

      <p className="mt-6 text-sm text-slate-600">
        New here?{" "}
        <Link to="/register" className="font-medium text-indigo-600 hover:underline">
          Create an account
        </Link>
      </p>
    </section>
  );
}
