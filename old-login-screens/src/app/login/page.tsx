import { LoginForm } from "@/components/Auth";
import { AuthShell } from "@/components/AuthShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Sign in | Merit Group Inc.", "Sign in to your Merit Group account.", "/login/");

export default function Page() {
  return (
    <AuthShell wide>
      <LoginForm />
    </AuthShell>
  );
}
