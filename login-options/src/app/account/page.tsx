import { Overview } from "@/components/Account";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("My account | Merit Group Inc.", "Your Merit Group account.", "/account/");

export default function Page() {
  return (
    <PageShell page="account" app>
      <Overview />
    </PageShell>
  );
}
