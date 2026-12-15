/**
 * Luna generated page
 * Page: AuditLogsPage
 * Route: /marketing-team-member-audit-logs
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import type { Metadata } from "next";
import { FigmaScreenDataProvider } from "@/components/luna-figma/useFigmaScreenData";
import { AuditLogsPage } from "@/components/luna-figma/AuditLogsPage";

export const metadata: Metadata = { title: "Audit-logs" };

export default function Page() {
  return (
    <FigmaScreenDataProvider routePath="marketing-team-member-audit-logs">
      <AuditLogsPage />
    </FigmaScreenDataProvider>
  );
}
