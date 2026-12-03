import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../AuthContext";
import { errorText } from "../api";

const inputClass =
  "w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0";

export default function Login() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  async function handleGoogle(res) {
    setError("");
    try {
      await googleLogin(res.credential, "donor");
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  return (
    <main className="min-h-screen relative overflow-hidden flex items-center justify-center p-gutter-md md:p-gutter-xl bg-light-surface">
      <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-light-surface-variant opacity-70" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 w-56 h-56 rounded-full bg-light-surface-container opacity-80" />

      <div className="relative w-full max-w-[440px] bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
        <span className="font-headline text-title-lg text-light-on-surface">FundSpark</span>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Welcome back</h1>
          <p className="font-body text-body-md text-light-on-surface-variant">Log in to manage your donations or campaigns.</p>
        </div>

        <div className="flex justify-center">
          <GoogleLogin onSuccess={handleGoogle} onError={() => setError("Google login failed.")} useOneTap />
        </div>

        <div className="flex items-center gap-gutter-sm">
          <div className="flex-1 h-px bg-light-outline-variant" />
          <span className="font-body text-body-sm text-light-on-surface-variant">or sign in with email</span>
          <div className="flex-1 h-px bg-light-outline-variant" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-email" className="font-label text-label-lg text-light-on-surface">Email</label>
            <input id="login-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="font-label text-label-lg text-light-on-surface">Password</label>
              <a href="#forgot" className="font-label text-label-sm text-light-on-surface underline">Forgot password?</a>
            </div>
            <input id="login-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} />
          </div>

          {error && (
            <p className="rounded bg-light-error-container text-light-on-error-container font-body text-body-sm px-3 py-2">{error}</p>
          )}

          <button type="submit" className="w-full inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container hover:text-light-on-primary-container">
            Log in to FundSpark
          </button>
        </form>

        <p className="text-center font-body text-body-sm text-light-on-surface-variant">
          New to FundSpark?{" "}
          <Link to="/signup" className="font-label text-label-sm text-light-on-surface underline">Create an account</Link>
        </p>
      </div>
    </main>
  );
}