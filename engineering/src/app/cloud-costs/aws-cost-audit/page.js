import CostAuditPage from "@/views/CostAuditPage";
import { meta } from "@/lib/meta";

export const metadata = meta("fr", "cloud-costs/aws-cost-audit");

export default function Page() {
  return <CostAuditPage lang="fr" />;
}
