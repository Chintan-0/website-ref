import { Admin } from "@/components/Admin";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Recruiter workspace | Merit Group Inc.", "Manage candidates, jobs and interviews.", "/admin/");

export default function Page() {
  return (
    <PageShell page="admin" app>
      <Admin />
    </PageShell>
  );
}
