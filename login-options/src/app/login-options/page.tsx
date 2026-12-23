import { LoginOptions } from "@/components/LoginOptions";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Sign in options | Merit Group Inc.", "Preview of sign in designs.", "/login-options/");

export default function Page() {
  return <LoginOptions />;
}
