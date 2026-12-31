export type AccountType = "user" | "operator";

export interface LoginValues {
  email: string;
  password: string;
}

export interface RegisterValues extends LoginValues {
  name: string;
  phone: string;
  district: string;
  accountType: AccountType;
  farmName: string;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;

export const normalizePhone = (phone: string) => phone.trim().replace(/[\s-]/g, "");

export function emailError(email: string) {
  if (!email.trim()) return "Enter your email address.";
  return EMAIL_RE.test(email.trim()) ? "" : "Enter a valid email address, e.g. name@example.com.";
}

/** The first rule the password breaks, or "" when it is fine. */
export function passwordError(password: string) {
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
  if (!/[a-z]/.test(password)) return "Password must include at least one lowercase letter.";
  return "";
}

export function validateLogin(v: LoginValues): FieldErrors<LoginValues> {
  const errors: FieldErrors<LoginValues> = {};
  const email = emailError(v.email);
  if (email) errors.email = email;
  if (!v.password) errors.password = "Enter your password.";
  return errors;
}

export function validateRegister(v: RegisterValues): FieldErrors<RegisterValues> {
  const errors: FieldErrors<RegisterValues> = {};
  if (v.name.trim().length < 2) errors.name = "Enter your full name.";
  const email = emailError(v.email);
  if (email) errors.email = email;
  const password = passwordError(v.password);
  if (password) errors.password = password;
  if (!PHONE_RE.test(normalizePhone(v.phone))) errors.phone = "Enter a valid Bangladeshi mobile number, e.g. 01712345678.";
  if (!v.district) errors.district = "Choose your district.";
  if (v.accountType === "operator" && v.farmName.trim().length < 2) errors.farmName = "Enter your farm or group name.";
  return errors;
}
