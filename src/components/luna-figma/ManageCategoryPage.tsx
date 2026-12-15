/**
 * Luna generated page
 * Figma frame: 5449:19126
 * Page: manage-category
 * Route: /marketing-team-member-manage-category
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import "./figma-theme.css";
import "./figma-responsive.css";
import { useEffect } from "react";
import { Dialog } from "@/components/ui/dialog";
import {
  closeCategoryModal,
  isCategoryFormDirty,
  openFigmaDialog,
  useFigmaScreenData,
  useDialogState,
} from "./useFigmaScreenData";
import { ManageCategoryMarketingCalendarSection } from "./ManageCategoryMarketingCalendarSection";
import { ManageCategoryTitleRowSection } from "./ManageCategoryTitleRowSection";
import { ManageCategoryContentColumnSection } from "./ManageCategoryContentColumnSection";
import { MonthlyCalendarProfileMenuModal } from "./MonthlyCalendarProfileMenuModal";
import { AddCategoryModal } from "./AddCategoryModal";
import { CreateActivityPopupModal } from "./CreateActivityPopupModal";
import { AnnualCalendarDefaultModal } from "./AnnualCalendarDefaultModal";

export function ManageCategoryPage() {
  const screenData = useFigmaScreenData();
  const dialog_act_302ca0c59c1b = useDialogState("act_302ca0c59c1b");
  const dialog_act_9c6be34838f4 = useDialogState("act_9c6be34838f4");
  useEffect(() => {
    if (screenData.routePath === "marketing-team-member/category/new") {
      openFigmaDialog("act_9c6be34838f4");
    }
  }, [screenData.routePath]);
  const dialog_act_90b53d2ecb8d = useDialogState("act_90b53d2ecb8d");
  const dialog_act_6441534980cd = useDialogState("act_6441534980cd");
  return (
    <div data-figma-bound={screenData.bound}
      data-figma-frame="5449:19126" className="relative flex min-h-screen w-full min-w-0 flex-col bg-background">
      <main id="main-content" className="flex w-full min-w-0 flex-1 flex-col">
        <ManageCategoryMarketingCalendarSection />
        <ManageCategoryTitleRowSection />
        <ManageCategoryContentColumnSection />
      </main>
      {dialog_act_302ca0c59c1b.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_302ca0c59c1b.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_302ca0c59c1b.close(); }}
          data-figma-dialog="act_302ca0c59c1b"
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
        open={dialog_act_9c6be34838f4.isOpen}
        onOpenChange={(open) => { if (!open) closeCategoryModal(); }}
        onRequestClose={() => {
          if (isCategoryFormDirty(screenData.values) && !window.confirm("Discard unsaved category details?")) {
            return false;
          }
          return true;
        }}
        labelledBy="create-category-title"
        restoreFocusSelector='[data-figma-node="5449:19138"]'
        className="fixed inset-0 z-[9999] flex items-center justify-center"
        overlayStyle={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
        style={{ position: "relative", maxHeight: "90vh", overflow: "auto", borderRadius: 8 }}
      >
        <div data-figma-dialog="act_9c6be34838f4">
          <AddCategoryModal />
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
    </div>
  );
}
