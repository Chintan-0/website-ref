import { Notifications } from "@/components/Account";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Notifications | Merit Group Inc.", "Your Merit Group account.", "/account/notifications/");

export default function Page() {
  return (
    <PageShell page="account" app>
      <Notifications />
    </PageShell>
  );
}
