/**
 * Luna generated page
 * Figma frame: 5327:3852
 * Page: Monthly-calendar-Profile Menu
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import "./figma-theme.css";
import "./figma-responsive.css";
import { useFigmaScreenData, useDialogState } from "./useFigmaScreenData";
import { MonthlyCalendarProfileMeMarketingCalendarSection } from "./MonthlyCalendarProfileMeMarketingCalendarSection";
import { MonthlyCalendarProfileMeSection_n_5327_10133 } from "./MonthlyCalendarProfileMeSection_n_5327_10133";
import { MonthlyCalendarProfileMeSeptember2026Section } from "./MonthlyCalendarProfileMeSeptember2026Section";
import { MonthlyCalendarProfileMeSection_n_5645_45615 } from "./MonthlyCalendarProfileMeSection_n_5645_45615";
import { CreateActivityPopupModal } from "./CreateActivityPopupModal";
import { AnnualCalendarDefaultModal } from "./AnnualCalendarDefaultModal";

export function MonthlyCalendarProfileMenuModal() {
  const screenData = useFigmaScreenData();
  const dialog_act_90b53d2ecb8d = useDialogState("act_90b53d2ecb8d");
  const dialog_act_6441534980cd = useDialogState("act_6441534980cd");
  const dialog_act_8dfb23821c94 = useDialogState("act_8dfb23821c94");
  const dialog_act_dc4af1ccd352 = useDialogState("act_dc4af1ccd352");
  const dialog_act_1152a02fb987 = useDialogState("act_1152a02fb987");
  const dialog_act_e94d6603581d = useDialogState("act_e94d6603581d");
  const dialog_act_f090b2e84752 = useDialogState("act_f090b2e84752");
  const dialog_act_4ca62c4f178b = useDialogState("act_4ca62c4f178b");
  const dialog_act_e6a676c62e03 = useDialogState("act_e6a676c62e03");
  return (
    <div data-figma-bound={screenData.bound}
      data-figma-frame="5327:3852" className="relative flex min-h-screen w-full min-w-0 flex-col bg-background">
      <main id="main-content" className="flex w-full min-w-0 flex-1 flex-col">
        <MonthlyCalendarProfileMeMarketingCalendarSection />
        <div className="flex w-full min-w-0 flex-col items-start md:flex-row">
        <MonthlyCalendarProfileMeSection_n_5327_10133 />
        <MonthlyCalendarProfileMeSeptember2026Section />
        <MonthlyCalendarProfileMeSection_n_5645_45615 />
        </div>
      </main>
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

      {dialog_act_8dfb23821c94.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_8dfb23821c94.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_8dfb23821c94.close(); }}
          data-figma-dialog="act_8dfb23821c94"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_dc4af1ccd352.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_dc4af1ccd352.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_dc4af1ccd352.close(); }}
          data-figma-dialog="act_dc4af1ccd352"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_1152a02fb987.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_1152a02fb987.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_1152a02fb987.close(); }}
          data-figma-dialog="act_1152a02fb987"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_e94d6603581d.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_e94d6603581d.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_e94d6603581d.close(); }}
          data-figma-dialog="act_e94d6603581d"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_f090b2e84752.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_f090b2e84752.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_f090b2e84752.close(); }}
          data-figma-dialog="act_f090b2e84752"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_4ca62c4f178b.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_4ca62c4f178b.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_4ca62c4f178b.close(); }}
          data-figma-dialog="act_4ca62c4f178b"
        >
          <div
            className="relative h-full max-h-full overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <AnnualCalendarDefaultModal />
          </div>
        </div>
      )}

      {dialog_act_e6a676c62e03.isOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-stretch justify-end" style={{ backgroundColor: "rgba(26, 32, 44, 0.584)" }}
          role="dialog"
          aria-modal="true"
          tabIndex={-1}
          ref={(el) => { el?.focus(); }}
          onClick={dialog_act_e6a676c62e03.close}
          onKeyDown={(e) => { if (e.key === "Escape") dialog_act_e6a676c62e03.close(); }}
          data-figma-dialog="act_e6a676c62e03"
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
