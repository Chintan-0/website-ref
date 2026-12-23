import { ForgotForm } from "@/components/Auth";
import { AuthShell } from "@/components/AuthShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Forgot password | Merit Group Inc.", "Reset your Merit Group password.", "/forgot-password/");

export default function Page() {
  return (
    <AuthShell>
      <ForgotForm />
    </AuthShell>
  );
}
