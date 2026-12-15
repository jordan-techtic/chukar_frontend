/**
 * Luna generated page
 * Page: ManageCategoryPage
 * Route: /marketing-team-member-manage-category
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import type { Metadata } from "next";
import { FigmaScreenDataProvider } from "@/components/luna-figma/useFigmaScreenData";
import { ManageCategoryPage } from "@/components/luna-figma/ManageCategoryPage";
import { RequireAuthClient } from "@/components/auth/RequireAuthClient";

export const metadata: Metadata = { title: "Manage-category" };

export default function Page() {
  return (
    <RequireAuthClient>
      <FigmaScreenDataProvider routePath="marketing-team-member-manage-category">
        <ManageCategoryPage />
      </FigmaScreenDataProvider>
    </RequireAuthClient>
  );
}
