import { RegisterForm } from "@/components/Auth";
import { AuthShell } from "@/components/AuthShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Create account | Merit Group Inc.", "Create your Merit Group account.", "/register/");

export default function Page() {
  return (
    <AuthShell wide>
      <RegisterForm />
    </AuthShell>
  );
}
