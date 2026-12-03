import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { useAuth } from "../AuthContext";
import { errorText } from "../api";

const inputClass =
  "w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0";

const roles = [
  { value: "donor", icon: "favorite", title: "Donor", text: "Support causes via eSewa or Stripe and track receipts.", note: "No KYC required" },
  { value: "individual", icon: "person", title: "Individual", text: "Go live right away. Verify ID photo & phone before payout.", note: "3% standard fee" },
  { value: "organisation", icon: "verified", title: "Organisation", text: "NGOs, schools & clubs. Approved before going live.", note: "2% fee" },
];

export default function SignUp() {
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("donor");
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", password: "" });
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await register({ ...form, role });
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  async function handleGoogle(res) {
    setError("");
    try {
      await googleLogin(res.credential, role);
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  return (
    <main className="min-h-screen py-gutter-xl px-gutter-md md:px-page-margin flex items-center justify-center bg-light-surface">
      <div className="w-full max-w-[780px] flex flex-col gap-gutter-lg">
        <div className="text-center flex flex-col items-center gap-gutter-xs">
          <span className="font-headline text-title-lg text-light-on-surface">FundSpark</span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Join FundSpark</h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Choose how you want to participate. Individuals go live immediately; organisations are verified before publishing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {roles.map((r) => (
            <button
              type="button"
              key={r.value}
              onClick={() => setRole(r.value)}
              className={`text-left bg-light-surface-container-lowest rounded-md p-gutter-md flex flex-col justify-between gap-gutter-sm ${
                role === r.value ? "border-2 border-light-primary" : "border border-light-outline-variant"
              }`}
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="material-symbols-outlined text-[24px] text-light-on-surface">{r.icon}</span>
                <h2 className="font-title text-title-lg text-light-on-surface">{r.title}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">{r.text}</p>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {role === r.value ? `Selected · ${r.note}` : r.note}
              </span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
            <h2 className="font-title text-title-md text-light-on-surface">
              {role === "organisation" ? "Organisation account" : "Your account"}
            </h2>
            <GoogleLogin onSuccess={handleGoogle} onError={() => setError("Google sign up failed.")} text="signup_with" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-lg text-light-on-surface">
                {role === "organisation" ? "Registered organisation name" : "Full name"}
              </label>
              <input name="full_name" required value={form.full_name} onChange={change} className={inputClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-lg text-light-on-surface">
                {role === "organisation" ? "Official email" : "Email"}
              </label>
              <input name="email" type="email" required value={form.email} onChange={change} className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-lg text-light-on-surface">Phone number</label>
              <input name="phone" type="tel" value={form.phone} onChange={change} className={`${inputClass} font-mono`} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="font-label text-label-lg text-light-on-surface">Password (min 8 characters)</label>
              <input name="password" type="password" required minLength={8} value={form.password} onChange={change} className={inputClass} />
            </div>
          </div>

          {error && (
            <p className="rounded bg-light-error-container text-light-on-error-container font-body text-body-sm px-3 py-2">{error}</p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {role === "organisation"
                ? "You will add your registration certificate and PAN after sign up."
                : "You can start right after sign up."}
            </p>
            <button type="submit" className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container hover:text-light-on-primary-container shrink-0">
              Create account
            </button>
          </div>
        </form>

        <p className="text-center font-body text-body-sm text-light-on-surface-variant">
          Already have an account?{" "}
          <Link to="/login" className="font-label text-label-sm text-light-on-surface underline">Log in</Link>
        </p>
      </div>
    </main>
  );
}