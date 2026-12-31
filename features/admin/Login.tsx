"use client";

import { useState, type FormEvent } from "react";

export default function Login({ ready }: { ready: boolean }) {
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/admin/login", { method: "POST", body: JSON.stringify({ password }) });
    if (res.ok) window.location.reload();
    else setError((await res.json()).error);
  };

  return (
    <main className="grid min-h-screen place-items-center p-5">
      <form onSubmit={submit} className="card w-full max-w-sm p-8">
        <h1 className="mb-6 text-2xl font-bold">Admin login</h1>
        {!ready && <p className="error mb-4">Set ADMIN_PASSWORD (12+ characters) and ADMIN_SECRET (32+ characters) first.</p>}
        <label className="label">Password<input className="input" type="password" name="password" required autoComplete="current-password" /></label>
        {error && <p className="error mt-3" role="alert">{error}</p>}
        <button className="btn mt-5 w-full">Log in</button>
      </form>
    </main>
  );
}
