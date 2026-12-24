import type { Metadata } from "next";
import GscPrivacyPage from "@/components/pages/GscPrivacyPage";
import { gscPrivacyMetadata } from "@/lib/gscPrivacy";

export const metadata: Metadata = gscPrivacyMetadata("ja");

export default function Page() {
  return <GscPrivacyPage lang="ja" />;
}
