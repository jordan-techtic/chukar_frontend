/**
 * Luna generated page
 * Page: ManageHolidayPage
 * Route: /marketing-team-member-manage-holiday
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import type { Metadata } from "next";
import { FigmaScreenDataProvider } from "@/components/luna-figma/useFigmaScreenData";
import { ManageHolidayPage } from "@/components/luna-figma/ManageHolidayPage";
import { RequireAuthClient } from "@/components/auth/RequireAuthClient";

export const metadata: Metadata = { title: "Manage-holiday" };

export default function Page() {
  return (
    <RequireAuthClient>
      <FigmaScreenDataProvider routePath="marketing-team-member-manage-holiday">
        <ManageHolidayPage />
      </FigmaScreenDataProvider>
    </RequireAuthClient>
  );
}
