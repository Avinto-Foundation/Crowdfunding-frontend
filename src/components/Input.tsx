import type { InputHTMLAttributes } from "react";

// Props: a label, plus any normal HTML input attributes
interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const base =
  "w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-0";

export default function Input({ label, className = "", ...props }: Props) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-label text-label-lg text-light-on-surface">{label}</span>
      <input {...props} className={`${base} ${className}`} />
    </label>
  );
}