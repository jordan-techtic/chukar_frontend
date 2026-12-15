/**
 * Luna generated page
 * Figma frame: 5359:17106
 * Page: manage-activity
 * Route: /marketing-team-member-manage-activity
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import "./figma-theme.css";
import "./figma-responsive.css";
import { useFigmaScreenData, useDialogState } from "./useFigmaScreenData";
import { ManageActivityMarketingCalendarSection } from "./ManageActivityMarketingCalendarSection";
import { ManageActivityTitleRowSection } from "./ManageActivityTitleRowSection";
import { ManageActivityContentColumnSection } from "./ManageActivityContentColumnSection";
import { MonthlyCalendarProfileMenuModal } from "./MonthlyCalendarProfileMenuModal";
import { CreateActivityTypeModal } from "./CreateActivityTypeModal";
import { CreateActivityPopupModal } from "./CreateActivityPopupModal";
import { AnnualCalendarDefaultModal } from "./AnnualCalendarDefaultModal";

export function ManageActivityPage() {
  const screenData = useFigmaScreenData();
  const dialog_act_ba35eb2255f6 = useDialogState("act_ba35eb2255f6");
  const dialog_act_3e47c2f5e482 = useDialogState("act_3e47c2f5e482");
  const dialog_act_90b53d2ecb8d = useDialogState("act_90b53d2ecb8d");
  const dialog_act_6441534980cd = useDialogState("act_6441534980cd");
  return (
    <div data-figma-bound={screenData.bound}
      data-figma-frame="5359:17106" className="relative flex min-h-screen w-full min-w-0 flex-col bg-background">
      <main id="main-content" className="flex w-full min-w-0 flex-1 flex-col">
        <ManageActivityMarketingCalendarSection />
        <ManageActivityTitleRowSection />
        <ManageActivityContentColumnSection />
      </main>
      {dialog_act_ba35eb2255f6.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_ba35eb2255f6.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_ba35eb2255f6.close(); }}
          data-figma-dialog="act_ba35eb2255f6"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MonthlyCalendarProfileMenuModal />
          </div>
        </div>
      )}

      {dialog_act_3e47c2f5e482.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_3e47c2f5e482.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_3e47c2f5e482.close(); }}
          data-figma-dialog="act_3e47c2f5e482"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <CreateActivityTypeModal />
          </div>
        </div>
      )}

      {dialog_act_90b53d2ecb8d.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_90b53d2ecb8d.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_90b53d2ecb8d.close(); }}
          data-figma-dialog="act_90b53d2ecb8d"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <CreateActivityPopupModal />
          </div>
        </div>
      )}

      {dialog_act_6441534980cd.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_6441534980cd.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_6441534980cd.close(); }}
          data-figma-dialog="act_6441534980cd"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}
    </div>
  );
}
