"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Select } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/Spinner";
import { useToast } from "@/components/ui/Toast";
import { authClient } from "@/lib/auth-client";
import { postRegisterPath } from "@/lib/auth-redirect";
import { DISTRICTS } from "@/lib/constants";
import { cn } from "@/lib/cn";
import { uploadToImgbb } from "@/lib/upload-image";
import {
  normalizePhone,
  validateRegister,
  type AccountType,
  type FieldErrors,
  type RegisterValues,
} from "@/lib/validation/auth";
import { PasswordInput } from "./PasswordInput";

const ACCOUNT_TYPES: Array<{
  value: AccountType;
  title: string;
  text: string;
}> = [
  {
    value: "user",
    title: "User (Buyer)",
    text: "Pre-order harvests by the kilo.",
  },
  {
    value: "operator",
    title: "Operator (Farmer group)",
    text: "List your harvest and sell directly.",
  },
];

const FIELD_IDS: Record<keyof RegisterValues, string> = {
  name: "name",
  email: "email",
  password: "password",
  phone: "phone",
  district: "district",
  accountType: "type-user",
  farmName: "farmName",
};
const FIELD_ORDER = Object.keys(FIELD_IDS) as Array<keyof RegisterValues>;

export function RegisterForm() {
  const router = useRouter();
  const toast = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<RegisterValues>({
    name: "",
    email: "",
    password: "",
    phone: "",
    district: "",
    accountType: "user",
    farmName: "",
  });
  const [fileName, setFileName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<FieldErrors<RegisterValues>>({});
  const [loading, setLoading] = useState(false);

  const set =
    <K extends keyof RegisterValues>(field: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((x) => ({ ...x, [field]: undefined }));
    };

  const isOperator = values.accountType === "operator";

  const onImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (imageUrl) {
      e.target.value = "";
      return;
    }

    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setImageError(undefined);
    setUploadingImage(true);
    try {
      const liveUrl = await uploadToImgbb(file);
      setImageUrl(liveUrl);
    } catch (err) {
      setFileName("");
      setImageUrl("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      setImageError(
        err instanceof Error ? err.message : "Could not upload image.",
      );
      toast.error("Image upload failed. Please try again.");
    } finally {
      setUploadingImage(false);
    }
  };

  const removeImage = () => {
    setImageUrl("");
    setFileName("");
    setImageError(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (uploadingImage) {
      toast.error("Please wait for the image upload to finish.");
      return;
    }

    const found = validateRegister(values);
    setErrors(found);
    const firstBad = FIELD_ORDER.find((f) => found[f]);
    if (firstBad) {
      document.getElementById(FIELD_IDS[firstBad])?.focus();
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        phone: normalizePhone(values.phone),
        district: values.district,
        role: values.accountType,
        image: imageUrl || undefined,
        ...(isOperator ? { farmName: values.farmName.trim() } : {}),
      };

      // The backend validates again, saves the user and starts the session.
      const { data, error } = await authClient.signUp.email(payload);
      if (error || !data) {
        toast.error(
          error?.message ||
            "We could not create your account. Please try again.",
        );
        return;
      }
      toast.success("Account created. Welcome to KrishiHaat!");
      router.replace(postRegisterPath(data.user.role ?? values.accountType));
      router.refresh();
    } catch {
      toast.error(
        "Could not reach the server. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const invalid = (f: keyof RegisterValues) => Boolean(errors[f]);

  return (
    <>
      <form onSubmit={onSubmit} noValidate>
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm font-semibold">Account type</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {ACCOUNT_TYPES.map((t) => {
              const selected = values.accountType === t.value;
              return (
                <label
                  key={t.value}
                  className={cn(
                    "relative flex cursor-pointer flex-col rounded-xl border p-4 transition focus-within:ring-2 focus-within:ring-gold/60",
                    selected
                      ? "border-pg bg-pg/5 ring-1 ring-pg"
                      : "border-line bg-white hover:border-gold",
                  )}
                >
                  <input
                    id={`type-${t.value}`}
                    type="radio"
                    name="accountType"
                    value={t.value}
                    checked={selected}
                    onChange={() => {
                      setValues((v) => ({ ...v, accountType: t.value }));
                      setErrors((x) => ({ ...x, farmName: undefined }));
                    }}
                    className="sr-only"
                  />
                  <span className="font-bold text-pg">{t.title}</span>
                  <span className="mt-1 text-xs leading-relaxed text-slate">
                    {t.text}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5 grid gap-x-4 sm:grid-cols-2">
          <Field
            id="name"
            label="Full name"
            error={errors.name}
            className="sm:col-span-2"
          >
            <Input
              id="name"
              autoComplete="name"
              placeholder="Your full name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={invalid("name")}
              aria-describedby="name-error"
            />
          </Field>

          <Field
            id="email"
            label="Email"
            error={errors.email}
            className="sm:col-span-2"
          >
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={values.email}
              onChange={set("email")}
              aria-invalid={invalid("email")}
              aria-describedby="email-error"
            />
          </Field>

          <Field
            id="password"
            label="Password"
            error={errors.password}
            hint="At least 6 characters, with one uppercase and one lowercase letter."
            className="sm:col-span-2"
          >
            <PasswordInput
              id="password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={values.password}
              onChange={set("password")}
              aria-invalid={invalid("password")}
              aria-describedby="password-error"
            />
          </Field>

          <Field id="phone" label="Phone" error={errors.phone}>
            <Input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              value={values.phone}
              onChange={set("phone")}
              aria-invalid={invalid("phone")}
              aria-describedby="phone-error"
            />
          </Field>

          <Field id="district" label="District" error={errors.district}>
            <Select
              id="district"
              value={values.district}
              onChange={set("district")}
              aria-invalid={invalid("district")}
              aria-describedby="district-error"
            >
              <option value="">Select district</option>
              {DISTRICTS.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </Select>
          </Field>

          <Field
            id="image"
            label="Profile photo"
            error={imageError}
            className="sm:col-span-2"
          >
            <div className="flex items-center gap-3">
              <input
                ref={fileInputRef}
                id="image"
                type="file"
                accept="image/*"
                onChange={onImageChange}
                disabled={uploadingImage || loading || Boolean(imageUrl)}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingImage || loading || Boolean(imageUrl)}
                className="cursor-pointer rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium text-pg transition hover:border-gold disabled:cursor-not-allowed disabled:opacity-60"
              >
                Choose file
              </button>
              <span className="min-w-0 flex-1 truncate text-sm text-slate">
                {fileName || "No file chosen"}
              </span>
              {uploadingImage && <Spinner />}
              {imageUrl && (
                <div className="relative shrink-0">
                  <img
                    src={imageUrl}
                    alt="Uploaded profile preview"
                    className="h-12 w-12 rounded-lg border border-line object-cover"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    aria-label="Remove uploaded image"
                    className="absolute -right-1.5 -top-1.5 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-black/75 text-xs font-bold text-white hover:bg-black"
                  >
                    ×
                  </button>
                </div>
              )}
            </div>
          </Field>

          {isOperator && (
            <Field
              id="farmName"
              label="Farm / Group name"
              error={errors.farmName}
              className="sm:col-span-2"
            >
              <Input
                id="farmName"
                placeholder="e.g. Barind Mango Growers"
                value={values.farmName}
                onChange={set("farmName")}
                aria-invalid={invalid("farmName")}
                aria-describedby="farmName-error"
              />
            </Field>
          )}
        </div>

        {isOperator && (
          <p className="mb-2 rounded-lg bg-gold/10 px-3 py-2 text-sm text-[#6B4A04]">
            New operator accounts are verified by an admin before you can create
            batches. You can log in and look around meanwhile.
          </p>
        )}

        <Button
          type="submit"
          size="block"
          raised
          disabled={loading || uploadingImage}
          className="mt-3 flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70"
        >
          {loading && <Spinner />}
          {loading ? "Creating your account…" : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        Already have an account?{" "}
        <Link
          className="font-bold text-pg underline-offset-4 hover:underline"
          href="/login"
        >
          Login
        </Link>
      </p>
    </>
  );
}
