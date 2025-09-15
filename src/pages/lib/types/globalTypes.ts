import { ReactNode } from "react";

export interface FormFieldProps {
  label: string;
  name: string;
  type?: "text" | "email" | "number" | "date" | "textarea";
  error?: boolean;
  errorMessage?: string;
  onchange: (value: string) => void;
  value: string;
}

export interface FormButtonTypes {
  children: ReactNode;
  type?: "submit" | "button" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "cancel";
}

export interface FormSelectProps {
  options: {
    label: string;
    value: string;
  }[];
  label: string;
  name: string;
  error?: boolean;
  errorMessage?: string;
  onChange: (val: string) => void;
}

export interface CompanyFormProps {
  isOpen: boolean;
  onClose: () => void;
  companyDetails: {
    company_name: string;
    company_start_year: string;
    company_end_year: string;
  }[];
  setCompanyDetails: (data: {
    company_name: string;
    company_start_year: string;
    company_end_year: string;
  }) => void;
}

export interface EducationFormProps {
  isOpen: boolean;
  onClose: () => void;
  educationDetails: {
    degree: string;
    college: string;
    startYear: string;
    endYear: string;
  };
  setEducationDetails: (details: {
    degree: string;
    college: string;
    startYear: string;
    endYear: string;
  }) => void;
}
