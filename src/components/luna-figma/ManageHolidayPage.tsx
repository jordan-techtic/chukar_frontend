/**
 * Luna generated page
 * Figma frame: 5621:28270
 * Page: Manage-holiday
 * Route: /marketing-team-member-manage-holiday
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import "./figma-theme.css";
import "./figma-responsive.css";
import { useEffect } from "react";
import { Dialog } from "@/components/ui/dialog";
import { closeHolidayModal, isHolidayFormDirty, openFigmaDialog, useFigmaScreenData, useDialogState } from "./useFigmaScreenData";
import { ManageHolidayMarketingCalendarSection } from "./ManageHolidayMarketingCalendarSection";
import { ManageHolidayTitleRowSection } from "./ManageHolidayTitleRowSection";
import { ManageHolidayContentColumnSection } from "./ManageHolidayContentColumnSection";
import { MonthlyCalendarProfileMenuModal } from "./MonthlyCalendarProfileMenuModal";
import { AddHolidayModal } from "./AddHolidayModal";
import { CreateActivityPopupModal } from "./CreateActivityPopupModal";
import { AnnualCalendarDefaultModal } from "./AnnualCalendarDefaultModal";
import { InviteUserModal } from "./InviteUserModal";

export function ManageHolidayPage() {
  const screenData = useFigmaScreenData();
  const dialog_act_0e7f4be472d9 = useDialogState("act_0e7f4be472d9");
  const dialog_act_8e0ab36f39bd = useDialogState("act_8e0ab36f39bd");
  useEffect(() => {
    if (screenData.routePath === "marketing/calendar/add-holiday") {
      openFigmaDialog("act_8e0ab36f39bd");
    }
  }, [screenData.routePath]);
  const dialog_act_90b53d2ecb8d = useDialogState("act_90b53d2ecb8d");
  const dialog_act_6441534980cd = useDialogState("act_6441534980cd");
  const dialog_act_9000c49ea1a5 = useDialogState("act_9000c49ea1a5");
  return (
    <div data-figma-bound={screenData.bound}
      data-figma-frame="5621:28270" className="relative flex min-h-screen w-full min-w-0 flex-col bg-background">
      <main id="main-content" className="flex w-full min-w-0 flex-1 flex-col">
        <ManageHolidayMarketingCalendarSection />
        <ManageHolidayTitleRowSection />
        <ManageHolidayContentColumnSection />
      </main>
      {dialog_act_0e7f4be472d9.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_0e7f4be472d9.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_0e7f4be472d9.close(); }}
          data-figma-dialog="act_0e7f4be472d9"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MonthlyCalendarProfileMenuModal />
          </div>
        </div>
      )}

      <Dialog
        open={dialog_act_8e0ab36f39bd.isOpen}
        onOpenChange={(open) => { if (!open) closeHolidayModal(); }}
        onRequestClose={() => {
          if (isHolidayFormDirty(screenData.values) && !window.confirm("Discard unsaved holiday details?")) {
            return false;
          }
          return true;
        }}
        labelledBy="create-new-holiday-title"
        restoreFocusSelector='[data-figma-node="5621:28290"]'
        className="fixed inset-0 z-[9999] flex items-center justify-center"
        overlayStyle={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
        style={{ position: "relative", maxHeight: "90vh", overflow: "auto", borderRadius: 8 }}
      >
        <div data-figma-dialog="act_8e0ab36f39bd">
          <AddHolidayModal />
        </div>
      </Dialog>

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

      {dialog_act_9000c49ea1a5.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_9000c49ea1a5.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_9000c49ea1a5.close(); }}
          data-figma-dialog="act_9000c49ea1a5"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <InviteUserModal />
          </div>
        </div>
      )}
    </div>
  );
}
