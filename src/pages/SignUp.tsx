import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";
import { useAuth } from "../AuthContext";
import { errorText, submitKyc } from "../api";
import Input from "../components/Input";
import KycUploadFields from "../components/KycUploadFields";
import type { KycData, RegisterForm, Role } from "../types";

// The three role cards at the top
interface RoleCard {
  value: Role;
  icon: string;
  title: string;
  text: string;
  note: string;
}

const roles: RoleCard[] = [
  { value: "donor", icon: "favorite", title: "Donor", text: "Support causes via eSewa or Stripe and track receipts.", note: "No KYC required" },
  { value: "individual", icon: "person", title: "Individual", text: "Go live right away. Verify ID photo & phone before payout.", note: "3% standard fee" },
  { value: "organisation", icon: "verified", title: "Organisation", text: "NGOs, schools & clubs. Approved before going live.", note: "2% fee" },
];

export default function SignUp() {
  const { register, googleLogin } = useAuth();
  const navigate = useNavigate();

  // State: the chosen role, the form fields, the KYC files, and status flags
  const [role, setRole] = useState<Role>("donor");
  const [form, setForm] = useState<Omit<RegisterForm, "role">>({
    full_name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [kyc, setKyc] = useState<KycData>({});
  const [accountCreated, setAccountCreated] = useState(false);
  const [error, setError] = useState("");

  const isOrg = role === "organisation";

  // Check if all org documents are ready
  const docsReady = !!(
    form.full_name &&
    kyc.registration_certificate &&
    kyc.pan_number &&
    kyc.pan_document
  );

  // Update form state when user types
  function change(e: ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Change role and clear old KYC files
  function chooseRole(value: Role) {
    if (value === role) return;
    setRole(value);
    setKyc({});
  }

  // Send the KYC documents
  function uploadDocs() {
    return submitKyc({ ...kyc, organisation_name: form.full_name });
  }

  // Handle form submit
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      if (!accountCreated) {
        await register({ ...form, role });
        setAccountCreated(true);
      }
      if (isOrg) await uploadDocs();
      navigate("/");
    } catch (err) {
      setError(errorText(err));
    }
  }

  // Handle Google sign up
  async function handleGoogle(res: CredentialResponse) {
    setError("");
    if (!res.credential) return;
    if (isOrg && !docsReady) {
      setError("Fill in the organisation name and documents below first, then continue with Google.");
      return;
    }
    try {
      await googleLogin(res.credential, role);
      if (isOrg) await uploadDocs();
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

        {/* Role cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {roles.map((r) => (
            <button
              type="button"
              key={r.value}
              onClick={() => chooseRole(r.value)}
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

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
            <h2 className="font-title text-title-md text-light-on-surface">
              {isOrg ? "Organisation account" : "Your account"}
            </h2>
            <GoogleLogin onSuccess={handleGoogle} onError={() => setError("Google sign up failed.")} text="signup_with" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <Input name="full_name" label={isOrg ? "Registered organisation name" : "Full name"} required value={form.full_name} onChange={change} />
            <Input name="email" type="email" label={isOrg ? "Official email" : "Email"} required value={form.email} onChange={change} />
            <Input name="phone" type="tel" label="Phone number" className="font-mono" value={form.phone} onChange={change} />
            <Input name="password" type="password" label="Password (min 8 characters)" required minLength={8} value={form.password} onChange={change} />
          </div>

          {/* Show KYC fields only for organisations */}
          {isOrg && <KycUploadFields kyc={kyc} setKyc={setKyc} />}

          {error && (
            <p className="rounded bg-light-error-container text-light-on-error-container font-body text-body-sm px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {isOrg ? "Your documents are reviewed before your campaigns can go live." : "You can start right after sign up."}
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container hover:text-light-on-primary-container shrink-0"
            >
              {accountCreated ? "Upload documents again" : "Create account"}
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