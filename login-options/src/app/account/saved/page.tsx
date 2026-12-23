import { Saved } from "@/components/Account";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Saved jobs | Merit Group Inc.", "Your Merit Group account.", "/account/saved/");

export default function Page() {
  return (
    <PageShell page="account" app>
      <Saved />
    </PageShell>
  );
}
