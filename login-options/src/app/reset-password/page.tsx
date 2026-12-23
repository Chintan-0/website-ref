import { ResetJourney } from "@/components/Journey";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Set a new password | Merit Group Inc.", "Choose a new password.", "/reset-password/");

export default function Page() {
  return <ResetJourney />;
}
