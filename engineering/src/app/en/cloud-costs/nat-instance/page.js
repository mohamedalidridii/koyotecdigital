import NatInstancePage from "@/views/NatInstancePage";
import { meta } from "@/lib/meta";

export const metadata = meta("en", "cloud-costs/nat-instance", { type: "article" });

export default function Page() {
  return <NatInstancePage lang="en" />;
}