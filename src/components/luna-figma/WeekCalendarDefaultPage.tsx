/**
 * Luna generated page
 * Figma frame: 5602:71490
 * Page: Week-calendar-default
 * Route: /week-calendar-default
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import "./figma-theme.css";
import "./figma-responsive.css";
import { Dialog } from "@/components/ui/dialog";
import {
  closeActivityModal,
  CREATE_ACTIVITY_ACTION,
  isActivityFormDirty,
  useFigmaScreenData,
  useDialogState,
} from "./useFigmaScreenData";
import { WeekCalendarDefaultMarketingCalendarSection } from "./WeekCalendarDefaultMarketingCalendarSection";
import { WeekCalendarDefaultSeptember2026Section } from "./WeekCalendarDefaultSeptember2026Section";
import { WeekCalendarDefaultSection_n_5602_71493 } from "./WeekCalendarDefaultSection_n_5602_71493";
import { WeekCalendarDefaultSection_n_5725_105846 } from "./WeekCalendarDefaultSection_n_5725_105846";
import { MonthlyCalendarProfileMenuModal } from "./MonthlyCalendarProfileMenuModal";
import { WeekCalendarAdvanceFilterModal } from "./WeekCalendarAdvanceFilterModal";
import { CreateActivityPopupModal } from "./CreateActivityPopupModal";
import { AnnualCalendarDefaultModal } from "./AnnualCalendarDefaultModal";
import { MonthlyCalendarNotesModal } from "./MonthlyCalendarNotesModal";

export function WeekCalendarDefaultPage() {
  const screenData = useFigmaScreenData();
  const dialog_act_1b4093185628 = useDialogState("act_1b4093185628");
  const dialog_act_0dd4ae302327 = useDialogState("act_0dd4ae302327");
  const dialog_act_0ccd4ea35d40 = useDialogState(CREATE_ACTIVITY_ACTION);
  const dialog_act_c77f170c369e = useDialogState("act_c77f170c369e");
  const dialog_act_9e536ea73c9b = useDialogState("act_9e536ea73c9b");
  return (
    <div data-figma-bound={screenData.bound}
      data-figma-frame="5602:71490" className="relative flex min-h-screen w-full min-w-0 flex-col bg-background">
      <main id="main-content" className="flex w-full min-w-0 flex-1 flex-col">
        <WeekCalendarDefaultMarketingCalendarSection />
        <WeekCalendarDefaultSeptember2026Section />
        <div className="flex w-full min-w-0 flex-col items-start md:flex-row">
        <WeekCalendarDefaultSection_n_5602_71493 />
        <WeekCalendarDefaultSection_n_5725_105846 />
        </div>
      </main>
      {dialog_act_1b4093185628.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_1b4093185628.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_1b4093185628.close(); }}
          data-figma-dialog="act_1b4093185628"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MonthlyCalendarProfileMenuModal />
          </div>
        </div>
      )}

      {dialog_act_0dd4ae302327.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_0dd4ae302327.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_0dd4ae302327.close(); }}
          data-figma-dialog="act_0dd4ae302327"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <WeekCalendarAdvanceFilterModal />
          </div>
        </div>
      )}

      <Dialog
        open={dialog_act_0ccd4ea35d40.isOpen}
        onOpenChange={(open) => { if (!open) closeActivityModal(); }}
        onRequestClose={() => {
          if (isActivityFormDirty(screenData.values) && !window.confirm("Discard unsaved activity details?")) {
            return false;
          }
          return true;
        }}
        labelledBy="create-activity-title"
        className="fixed inset-0 z-[9999] flex items-center justify-center"
        overlayStyle={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
        style={{ position: "relative", maxHeight: "90vh", overflow: "auto", borderRadius: 8 }}
      >
        <div data-figma-dialog={CREATE_ACTIVITY_ACTION}>
          <CreateActivityPopupModal />
        </div>
      </Dialog>

      {dialog_act_c77f170c369e.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_c77f170c369e.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_c77f170c369e.close(); }}
          data-figma-dialog="act_c77f170c369e"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_9e536ea73c9b.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_9e536ea73c9b.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_9e536ea73c9b.close(); }}
          data-figma-dialog="act_9e536ea73c9b"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MonthlyCalendarNotesModal />
          </div>
        </div>
      )}
    </div>
  );
}
