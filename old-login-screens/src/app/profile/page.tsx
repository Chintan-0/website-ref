import { PageShell } from "@/components/PageShell";
import { ProfileForm } from "@/components/Profile";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Your profile | Merit Group Inc.", "Build your Merit Group profile.", "/profile/");

export default function Page() {
  return (
    <PageShell page="profile" app>
      <ProfileForm />
    </PageShell>
  );
}
