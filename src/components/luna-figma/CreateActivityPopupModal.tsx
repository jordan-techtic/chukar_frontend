/**
 * Luna generated page
 * Figma frame: 5217:16193
 * Page: create-activity-popup
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import { useEffect } from "react";
import "./figma-theme.css";
import "./figma-responsive.css";
import { consumeActivityEndDate, triggerFigmaReload, useFigmaScreenData } from "./useFigmaScreenData";
import { CreateActivityPopupModalWindowSection } from "./CreateActivityPopupModalWindowSection";

export function CreateActivityPopupModal() {
  const screenData = useFigmaScreenData();
  useEffect(() => {
    const endDate = consumeActivityEndDate();
    if (endDate) {
      screenData.setField("end-date", endDate);
    }
    triggerFigmaReload();
    // Mount-only: bind the calendar cell's end_date and load existing activities.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div
      data-figma-bound={screenData.bound}
      data-figma-frame="5217:16193"
      className="relative max-w-full"
      style={{ width: 683, height: 410 }}
    >
        <CreateActivityPopupModalWindowSection />
    </div>
  );
}
