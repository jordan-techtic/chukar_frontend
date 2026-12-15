/**
 * Luna generated page
 * Page: WeekCalendarDefaultPage
 * Route: /week-calendar-default
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import type { Metadata } from "next";
import { FigmaScreenDataProvider } from "@/components/luna-figma/useFigmaScreenData";
import { WeekCalendarDefaultPage } from "@/components/luna-figma/WeekCalendarDefaultPage";
import { RequireAuthClient } from "@/components/auth/RequireAuthClient";

export const metadata: Metadata = { title: "Week-calendar-default" };

export default function Page() {
  return (
    <RequireAuthClient>
      <FigmaScreenDataProvider routePath="week-calendar-default">
        <WeekCalendarDefaultPage />
      </FigmaScreenDataProvider>
    </RequireAuthClient>
  );
}
