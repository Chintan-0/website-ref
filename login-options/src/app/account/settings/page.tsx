import { Settings } from "@/components/Account";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Settings | Merit Group Inc.", "Your Merit Group account.", "/account/settings/");

export default function Page() {
  return (
    <PageShell page="account" app>
      <Settings />
    </PageShell>
  );
}
