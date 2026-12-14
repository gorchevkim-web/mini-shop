import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import FormField from "../components/FormField";
import { validateEmail, validateName, validatePassword } from "../lib/validation";

type Errors = { name?: string; email?: string; password?: string; confirm?: string };

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Errors = {
      name: validateName(name),
      email: validateEmail(email),
      password: validatePassword(password),
      confirm: confirm === password ? "" : "The passwords do not match",
    };
    setErrors(next);
    setDone(false);
    if (!next.name && !next.email && !next.password && !next.confirm) {
      // Phase 5 will send the data to the server, which hashes the password with bcrypt.
      setDone(true);
    }
  }

  return (
    <section className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold text-slate-900">Create account</h1>
      <p className="mt-1 text-sm text-slate-500">It takes less than a minute.</p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <FormField id="name" label="Full name" autoComplete="name" value={name} onChange={setName} error={errors.name} />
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
          autoComplete="new-password"
          placeholder="8+ characters, a letter and a number"
          value={password}
          onChange={setPassword}
          error={errors.password}
        />
        <FormField
          id="confirm"
          label="Repeat password"
          type="password"
          autoComplete="new-password"
          value={confirm}
          onChange={setConfirm}
          error={errors.confirm}
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-semibold text-white hover:bg-indigo-700"
        >
          Create account
        </button>
      </form>

      {done && (
        <p className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800" role="status">
          The form is valid. Saving the account on the server comes in Phase 5.
        </p>
      )}

      <p className="mt-6 text-sm text-slate-600">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-indigo-600 hover:underline">
          Login
        </Link>
      </p>
    </section>
  );
}
