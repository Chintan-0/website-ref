import { ResetForm } from "@/components/Auth";
import { AuthShell } from "@/components/AuthShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Set a new password | Merit Group Inc.", "Choose a new password.", "/reset-password/");

export default function Page() {
  return (
    <AuthShell>
      <ResetForm />
    </AuthShell>
  );
}
