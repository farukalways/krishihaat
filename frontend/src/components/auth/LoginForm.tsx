"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { Spinner } from "@/components/ui/Spinner";
import { useToast } from "@/components/ui/Toast";
import { authClient } from "@/lib/auth-client";
import { postLoginPath, safeNextPath } from "@/lib/auth-redirect";
import { validateLogin, type FieldErrors, type LoginValues } from "@/lib/validation/auth";
import { GoogleButton } from "./GoogleButton";
import { PasswordInput } from "./PasswordInput";

/** `nextPath` is the page the visitor was trying to open (the ?next= value), if any. */
export function LoginForm({ nextPath }: { nextPath?: string }) {
  const router = useRouter();
  const toast = useToast();
  const next = safeNextPath(nextPath);

  const [values, setValues] = useState<LoginValues>({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors<LoginValues>>({});
  const [loading, setLoading] = useState(false);

  const set = (field: keyof LoginValues) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((x) => ({ ...x, [field]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validateLogin(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(found.email ? "email" : "password")?.focus();
      return;
    }

    setLoading(true);
    try {
      // The request goes to the backend; we only move on once it has answered.
      const { data, error } = await authClient.signIn.email({ email: values.email.trim(), password: values.password });
      if (error || !data) {
        toast.error(error?.message || "Invalid email or password.");
        return;
      }
      toast.success("Welcome back!");
      router.replace(postLoginPath(next, data.user.role));
      router.refresh();
    } catch {
      toast.error("Could not reach the server. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={onSubmit} noValidate>
        <Field id="email" label="Email" error={errors.email}>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={set("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="email-error"
          />
        </Field>

        <Field id="password" label="Password" error={errors.password} className="mt-1">
          <PasswordInput
            id="password"
            autoComplete="current-password"
            placeholder="Your password"
            value={values.password}
            onChange={set("password")}
            aria-invalid={Boolean(errors.password)}
            aria-describedby="password-error"
          />
        </Field>

        <Button
          type="submit"
          size="block"
          raised
          disabled={loading}
          className="mt-3 flex items-center justify-center gap-2 disabled:cursor-wait disabled:opacity-70"
        >
          {loading && <Spinner />}
          {loading ? "Logging in…" : "Login"}
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-slate">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>

      <GoogleButton redirectTo={postLoginPath(next, "user")} />

      <p className="mt-6 text-center text-sm text-slate">
        New to KrishiHaat?{" "}
        <Link className="font-bold text-pg underline-offset-4 hover:underline" href="/register">
          Create an account
        </Link>
      </p>
    </>
  );
}
