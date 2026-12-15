/**
 * Luna generated page
 * Figma frame: 5329:12177
 * Page: audit-logs
 * Route: /marketing-team-member-audit-logs
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import "./figma-theme.css";
import "./figma-responsive.css";
import { useFigmaScreenData, useDialogState } from "./useFigmaScreenData";
import { AuditLogsMarketingCalendarSection } from "./AuditLogsMarketingCalendarSection";
import { AuditLogsTitleRowSection } from "./AuditLogsTitleRowSection";
import { AuditLogsWorkspaceSplitSection } from "./AuditLogsWorkspaceSplitSection";
import { MonthlyCalendarProfileMenuModal } from "./MonthlyCalendarProfileMenuModal";
import { CreateActivityPopupModal } from "./CreateActivityPopupModal";
import { AnnualCalendarDefaultModal } from "./AnnualCalendarDefaultModal";

export function AuditLogsPage() {
  const screenData = useFigmaScreenData();
  const dialog_act_df2119e3cd6b = useDialogState("act_df2119e3cd6b");
  const dialog_act_90b53d2ecb8d = useDialogState("act_90b53d2ecb8d");
  const dialog_act_6441534980cd = useDialogState("act_6441534980cd");
  return (
    <div data-figma-bound={screenData.bound}
      data-figma-frame="5329:12177" className="relative flex min-h-screen w-full min-w-0 flex-col bg-background">
      <main id="main-content" className="flex w-full min-w-0 flex-1 flex-col">
        <AuditLogsMarketingCalendarSection />
        <AuditLogsTitleRowSection />
        <AuditLogsWorkspaceSplitSection />
      </main>
      {dialog_act_df2119e3cd6b.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_df2119e3cd6b.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_df2119e3cd6b.close(); }}
          data-figma-dialog="act_df2119e3cd6b"
        >
          <div
            className="relative max-h-[90vh] overflow-auto rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <MonthlyCalendarProfileMenuModal />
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
