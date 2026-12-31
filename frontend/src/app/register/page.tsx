import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Register" };

export default function RegisterPage() {
  return (
    <AuthLayout wide title="Create your account" description="Buy straight from the farm, or sell your harvest as a farmer group.">
      <RegisterForm />
    </AuthLayout>
  );
}
