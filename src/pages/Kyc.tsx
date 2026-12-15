import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useAuth } from "../AuthContext";
import { errorText, getMyKyc, submitKyc } from "../api";
import type { KycForm, KycRecord } from "../types";
import Input from "../components/Input";

// ---------- small pieces ----------

// Draws the status word as a colored pill (cream / green / red).
function StatusBadge({ status }: { status: KycRecord["status"] }) {
  const colors = {
    pending: "bg-light-primary-container text-light-on-primary-container",
    approved: "bg-light-success text-light-on-success",
    rejected: "bg-light-error-container text-light-on-error-container",
  };
  return (
    <span className={`inline-block rounded-pill px-gutter-md py-1 font-label text-label-lg ${colors[status]}`}>
      {status}
    </span>
  );
}

// Draws one labeled file picker (for the photo and the PDF documents).
function FileField({ label, name, onChange }: { label: string; name: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-lg text-light-on-surface">{label}</span>
      <input
        type="file"
        name={name}
        accept="image/*,.pdf"
        required
        onChange={onChange}
        className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-sm text-light-on-surface file:mr-3 file:rounded file:border-0 file:bg-light-surface-variant file:px-3 file:py-1 file:font-label file:text-label-sm"
      />
    </label>
  );
}

// Shown when rejected: the reason + a button that reopens the form.
function RejectedBox({ reason, onResubmit }: { reason: string; onResubmit: () => void }) {
  return (
    <div className="rounded-soft border border-light-outline-variant bg-light-error-container p-gutter-lg flex flex-col gap-gutter-md">
      <p className="font-body text-body-md text-light-on-error-container">
        Your verification was rejected — {reason || "no reason was given"}.
      </p>
      <button
        onClick={onResubmit}
        className="self-start rounded bg-light-primary px-gutter-lg py-2 font-label text-label-lg text-light-on-primary transition-opacity duration-state-change hover:opacity-90"
      >
        Resubmit documents
      </button>
    </div>
  );
}

// ---------- the page ----------

export default function Kyc() {
  const { user } = useAuth();
  const isOrg = user?.role === "organisation";

  const [kyc, setKyc] = useState<KycRecord | null>(null); // what the backend says about me
  const [loading, setLoading] = useState(true);           // true while the first check runs
  const [showForm, setShowForm] = useState(false);        // do we show the upload form?
  const [error, setError] = useState("");                 // last error message, if any
  const [form, setForm] = useState<KycForm>({});          // what the user typed / picked

  // Runs once when the page opens: fetch the current KYC status.
  async function loadKyc() {
    setLoading(true);
    setKyc(await getMyKyc());
    setLoading(false);
  }

  useEffect(() => {
    loadKyc();
  }, []);

  // One handler for every input: saves typed text OR the chosen file.
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value, files } = e.target;
    setForm({ ...form, [name]: files && files.length > 0 ? files[0] : value });
  }

  // Sends the form to the backend, then refreshes the status.
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      await submitKyc(form);
      setShowForm(false);
      await loadKyc();
    } catch (err) {
      setError(errorText(err));
    }
  }

  if (loading) {
    return (
      <main className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section">
        <p className="font-body text-body-md text-light-on-surface-variant">Checking your verification status...</p>
      </main>
    );
  }

  return (
    <main className="max-w-[1200px] mx-auto px-gutter-md md:px-page-margin py-section">
      <div className="max-w-[560px] mx-auto flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
            Verify your account
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
            {isOrg
              ? "Upload your registration certificate and PAN details. We review them before your campaigns go live."
              : "Upload a photo of your ID. We review it before your campaigns go live."}
          </p>
        </div>

        {kyc && !showForm && kyc.status === "pending" && (
          <div className="rounded-soft border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-soft flex flex-col gap-gutter-sm">
            <StatusBadge status="pending" />
            <p className="font-body text-body-md text-light-on-surface">
              Your documents are under review. We will email you the result.
            </p>
          </div>
        )}

        {kyc && !showForm && kyc.status === "approved" && (
          <div className="rounded-soft border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-soft flex flex-col gap-gutter-sm">
            <StatusBadge status="approved" />
            <p className="font-body text-body-md text-light-on-surface">You are verified. You can create campaigns now.</p>
          </div>
        )}

        {kyc && !showForm && kyc.status === "rejected" && (
          <RejectedBox reason={kyc.rejection_reason ?? ""} onResubmit={() => setShowForm(true)} />
        )}

        {(!kyc || showForm) && (
          <form
            onSubmit={handleSubmit}
            className="rounded-soft border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-soft flex flex-col gap-gutter-md"
          >
            {isOrg ? (
              <>
                <Input label="Organisation name" name="organisation_name" value={form.organisation_name ?? ""} onChange={handleChange} required />
                <FileField label="Registration certificate" name="registration_certificate" onChange={handleChange} />
                <Input label="PAN number" name="pan_number" value={form.pan_number ?? ""} onChange={handleChange} required />
                <FileField label="PAN document" name="pan_document" onChange={handleChange} />
              </>
            ) : (
              <>
                <Input label="ID number" name="id_number" value={form.id_number ?? ""} onChange={handleChange} required />
                <FileField label="Photo of your ID" name="id_photo" onChange={handleChange} />
              </>
            )}

            {error && <p className="font-body text-body-sm text-light-error">{error}</p>}

            <button
              type="submit"
              className="self-start rounded bg-light-primary px-gutter-lg py-2 font-label text-label-lg text-light-on-primary transition-colors duration-state-change hover:bg-light-primary-container hover:text-light-on-primary-container"
            >
              Submit for review
            </button>
          </form>
        )}
      </div>
    </main>
  );
}