import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Login" };

type Props = { searchParams: Promise<{ next?: string | string[] }> };

export default async function LoginPage({ searchParams }: Props) {
  const { next } = await searchParams;
  return (
    <AuthLayout title="Welcome back" description="Log in to pre-order harvests or manage your batches.">
      <LoginForm nextPath={Array.isArray(next) ? next[0] : next} />
    </AuthLayout>
  );
}
