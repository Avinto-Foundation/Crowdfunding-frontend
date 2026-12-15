import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useAuth } from "../AuthContext";
import { errorText } from "../api";

const inputClass =
  "w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0";

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // Update form state when user types
  function change(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle email/password login
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  // Handle Google login
  async function handleGoogle(res: CredentialResponse) {
    setError("");
    if (!res.credential) return;
    try {
      await googleLogin(res.credential, "donor");
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  return (
    <main className="min-h-screen py-gutter-xl px-gutter-md md:px-page-margin flex items-center justify-center bg-light-surface">
      <div className="w-full max-w-[420px] flex flex-col gap-gutter-lg">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-headline text-title-lg text-light-on-surface">FundSpark</span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Welcome back</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
        >
          <GoogleLogin onSuccess={handleGoogle} onError={() => setError("Google login failed.")} text="signin_with" />

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Email</span>
            <input name="email" type="email" required value={form.email} onChange={change} className={inputClass} />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">Password</span>
            <input name="password" type="password" required value={form.password} onChange={change} className={inputClass} />
          </label>

          {error && (
            <p className="rounded bg-light-error-container text-light-on-error-container font-body text-body-sm px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container hover:text-light-on-primary-container"
          >
            Log in
          </button>
        </form>

        <p className="text-center font-body text-body-sm text-light-on-surface-variant">
          Don't have an account?{" "}
          <Link to="/signup" className="font-label text-label-sm text-light-on-surface underline">Sign up</Link>
        </p>
      </div>
    </main>
  );
}