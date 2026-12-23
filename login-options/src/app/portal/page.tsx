import { Portal } from "@/components/Portal";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Candidate portal | Merit Group Inc.", "Track an application from applied to onboarding.", "/portal/");

export default function Page() {
  return (
    <PageShell page="portal" app>
      <Portal />
    </PageShell>
  );
}
