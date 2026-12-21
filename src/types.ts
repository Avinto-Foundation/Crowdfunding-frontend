// Three roles a user can have
export type Role = "donor" | "individual" | "organisation";

// User object returned by the backend
export interface User {
  id: number;
  email: string;
  full_name: string;
  role: Role;
  phone?: string;
  is_staff?: boolean;
}

// sign
export interface RegisterForm {
  full_name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
}

//kyc documents 
export interface KycData {
  organisation_name?: string;
  registration_certificate?: File;
  pan_number?: string;
  pan_document?: File;
  id_photo?: File;
  id_number?: string;
}

// KYC status returned by the backend
export interface KycRecord {
  status: "pending" | "approved" | "rejected";
  rejection_reason?: string;         // reject bhayepachhi matra aunchha
}

// Form data for KYC submission
export interface KycForm {
  id_number?: string;
  id_photo?: File;
  organisation_name?: string;
  registration_certificate?: File;
  pan_number?: string;
  pan_document?: File;
}