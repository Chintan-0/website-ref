import { Careers } from "@/components/Careers";
import { PageShell } from "@/components/PageShell";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Careers | Merit Group Inc.", "Browse sample roles and apply.", "/careers/");

export default function Page() {
  return (
    <PageShell page="careers">
      <Careers />
    </PageShell>
  );
}
