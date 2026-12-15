import type { ChangeEvent } from "react";
import Input from "./Input";
import type { KycData } from "../types";

// Reusable file input settings
const fileProps = {
  type: "file",
  accept: "image/*,.pdf",
  className:
    "file:mr-3 file:rounded file:border-0 file:bg-light-surface-variant file:px-3 file:py-1 file:font-label file:text-label-sm",
};

// The three fields an organisation must upload
const fields = [
  { name: "registration_certificate", label: "Registration certificate", ...fileProps },
  { name: "pan_number", label: "PAN number", type: "text" },
  { name: "pan_document", label: "PAN document", ...fileProps },
];

interface Props {
  kyc: KycData;
  setKyc: (kyc: KycData) => void;
}

export default function KycUploadFields({ kyc, setKyc }: Props) {
  // Handle both text and file inputs in one function
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, files, value } = e.target;
    setKyc({ ...kyc, [name]: files ? files[0] : value });
  }

  return (
    <div className="flex flex-col gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
      <p className="font-body text-body-sm text-light-on-surface-variant">
        Verification documents (image or PDF). We review them before you go live.
      </p>
      {fields.map((f) => (
        <Input key={f.name} {...f} required onChange={handleChange} />
      ))}
    </div>
  );
}