/**
 * Luna generated layout
 * Figma node: 5329:12225
 * Section: WorkspaceSplit
 * Route: /marketing-team-member-audit-logs
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import { figmaFieldProps, figmaUnresolvedActionProps } from "./useFigmaScreenData";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "./ChevronDown";
import { Pagination6537E1 } from "./Pagination6537E1";
export function AuditLogsWorkspaceSplitSection() {
  return (
    <section data-figma-node="5329:12225" className="relative box-border w-full min-w-0 min-h-[601px] flex flex-row items-start z-[2]">
      <div data-figma-node="5329:12247" className="box-border flex-1 min-w-0 self-stretch relative flex flex-col items-start gap-6 pr-[40px] pb-[40px] pl-[40px]">
        <div data-figma-node="5329:12256" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[10px] relative flex flex-row items-start gap-4 flex-wrap gap-y-3 border-[#e2d9d0] border-[1px] pt-[15px] pr-[15px] pb-[15px] pl-[15px] bg-surface">
          <div data-figma-node="5329:12257" className="box-border flex-1 min-w-[min(175px,100%)] h-auto relative flex flex-col items-start gap-1.5">
            <p data-figma-node="5329:12258" className="box-border w-max max-w-[min(75px,100%)] h-auto min-h-[14px] shrink-0 font-onest text-[11px] font-[700] leading-[14px] uppercase text-left whitespace-nowrap text-color-10">Date Range</p>
            <div className="box-border self-stretch min-w-0 shrink-0 rounded-[6px] relative border-[#e2d9d0] border-[1px] h-[33px]"><select data-figma-node="5329:12259" name="date-range" data-figma-field="date-range" data-figma-field-origin="design_text" {...figmaFieldProps("date-range")} aria-label="Sep 1, 2026 - Sep 18, 2026" className="absolute inset-0 h-full w-full appearance-none bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-text-primary font-onest text-[13px] font-[400] leading-[17px] text-left min-[1440px]:whitespace-nowrap pt-[8px] pr-[12px] pb-[8px] pl-[12px]"><option value="">Sep 1, 2026 - Sep 18, 2026</option>{/* LUNA-UNRESOLVED: no list endpoint matched for this select's options; wire one in useFigmaScreenData.ts or add static <option>s. */}</select><div className="pointer-events-none absolute inset-0"><div data-figma-node="5339:8827" data-figma-component="5121:5917" className="box-border w-[14px] h-[14px] absolute left-[361px] top-[10px] overflow-hidden block">
  <svg data-figma-node="I5339:8827;403:184" viewBox="0 0 14 14" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[0%] w-[100%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M11.0833 1.16667L10.5 1.16667L10.5 0.583333C10.5 0.428624 10.4385 0.280251 10.3291 0.170854C10.2197 0.0614582 10.0714 9.71445e-17 9.91667 0C9.76196 1.13335e-16 9.61358 0.0614582 9.50419 0.170854C9.39479 0.280251 9.33333 0.428624 9.33333 0.583333L9.33333 1.16667L4.66667 1.16667L4.66667 0.583333C4.66667 0.428624 4.60521 0.280251 4.49581 0.170854C4.38642 0.0614582 4.23804 9.71445e-17 4.08333 0C3.92862 1.13335e-16 3.78025 0.0614582 3.67085 0.170854C3.56146 0.280251 3.5 0.428624 3.5 0.583333L3.5 1.16667L2.91667 1.16667C2.1434 1.16759 1.40208 1.47518 0.855295 2.02196C0.308514 2.56874 0.00092625 3.31007 9.06682e-16 4.08333L0 11.0833C0.00092625 11.8566 0.308514 12.5979 0.855295 13.1447C1.40208 13.6915 2.1434 13.9991 2.91667 14L11.0833 14C11.8566 13.9991 12.5979 13.6915 13.1447 13.1447C13.6915 12.5979 13.9991 11.8566 14 11.0833L14 4.08333C13.9991 3.31007 13.6915 2.56874 13.1447 2.02196C12.5979 1.47518 11.8566 1.16759 11.0833 1.16667L11.0833 1.16667ZM1.16667 4.08333C1.16667 3.6192 1.35104 3.17409 1.67923 2.8459C2.00742 2.51771 2.45254 2.33333 2.91667 2.33333L11.0833 2.33333C11.5475 2.33333 11.9926 2.51771 12.3208 2.8459C12.649 3.17409 12.8333 3.6192 12.8333 4.08333L12.8333 4.66667L1.16667 4.66667L1.16667 4.08333ZM11.0833 12.8333L2.91667 12.8333C2.45254 12.8333 2.00742 12.649 1.67923 12.3208C1.35104 11.9926 1.16667 11.5475 1.16667 11.0833L1.16667 5.83333L12.8333 5.83333L12.8333 11.0833C12.8333 11.5475 12.649 11.9926 12.3208 12.3208C11.9926 12.649 11.5475 12.8333 11.0833 12.8333Z" fill="#686868" /></svg>
  <svg data-figma-node="I5339:8827;403:185" viewBox="0 0 1.75 1.75" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[42.857%] w-[14.286%]! top-[57.143%] h-[14.286%]! pointer-events-none overflow-visible"><path d="M0.875 1.75C1.35825 1.75 1.75 1.35825 1.75 0.875C1.75 0.391751 1.35825 0 0.875 0C0.391751 0 0 0.391751 0 0.875C0 1.35825 0.391751 1.75 0.875 1.75Z" fill="#686868" /></svg>
  <svg data-figma-node="I5339:8827;403:186" viewBox="0 0 1.75 1.75" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[21.429%] w-[14.286%]! top-[57.143%] h-[14.286%]! pointer-events-none overflow-visible"><path d="M0.875 1.75C1.35825 1.75 1.75 1.35825 1.75 0.875C1.75 0.391751 1.35825 0 0.875 0C0.391751 0 0 0.391751 0 0.875C0 1.35825 0.391751 1.75 0.875 1.75Z" fill="#686868" /></svg>
  <svg data-figma-node="I5339:8827;403:187" viewBox="0 0 1.75 1.75" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[64.286%] w-[14.286%]! top-[57.143%] h-[14.286%]! pointer-events-none overflow-visible"><path d="M0.875 1.75C1.35825 1.75 1.75 1.35825 1.75 0.875C1.75 0.391751 1.35825 0 0.875 0C0.391751 0 0 0.391751 0 0.875C0 1.35825 0.391751 1.75 0.875 1.75Z" fill="#686868" /></svg>
</div></div></div>
          </div>
          <div data-figma-node="5329:12263" className="box-border flex-1 min-w-0 h-auto relative flex flex-col items-start gap-1.5">
            <p data-figma-node="5329:12264" className="box-border w-max max-w-[min(34px,100%)] h-auto min-h-[14px] shrink-0 font-onest text-[11px] font-[700] leading-[14px] uppercase text-left whitespace-nowrap text-color-10">User</p>
            <div className="box-border self-stretch min-w-0 shrink-0 rounded-[6px] relative border-[#e2d9d0] border-[1px] h-[33px]"><select data-figma-node="5329:12265" name="user" data-figma-field="user" data-figma-field-origin="design_text" {...figmaFieldProps("user")} aria-label="All Users" className="absolute inset-0 h-full w-full appearance-none bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-text-primary font-onest text-[13px] font-[400] leading-[17px] text-left whitespace-nowrap pt-[8px] pr-[12px] pb-[8px] pl-[12px]"><option value="">All Users</option>{/* LUNA-UNRESOLVED: no list endpoint matched for this select's options; wire one in useFigmaScreenData.ts or add static <option>s. */}</select><div className="pointer-events-none absolute inset-0"><ChevronDown data-figma-node="5339:8833" data-figma-component="5111:6287" className="box-border w-[16px] h-[16px] absolute left-[359px] top-[8px] overflow-hidden" /></div></div>
          </div>
          <div data-figma-node="5329:12269" className="box-border flex-1 min-w-0 h-auto relative flex flex-col items-start gap-1.5">
            <p data-figma-node="5329:12270" className="box-border w-max max-w-[min(78px,100%)] h-auto min-h-[14px] shrink-0 font-onest text-[11px] font-[700] leading-[14px] uppercase text-left whitespace-nowrap text-color-10">Action Type</p>
            <div className="box-border self-stretch min-w-0 shrink-0 rounded-[6px] relative border-[#e2d9d0] border-[1px] h-[33px]"><select data-figma-node="5329:12271" name="action-type" data-figma-field="action-type" data-figma-field-origin="design_text" {...figmaFieldProps("action-type")} aria-label="All Actions" className="absolute inset-0 h-full w-full appearance-none bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-text-primary font-onest text-[13px] font-[400] leading-[17px] text-left whitespace-nowrap pt-[8px] pr-[12px] pb-[8px] pl-[12px]"><option value="">All Actions</option>{/* LUNA-UNRESOLVED: no list endpoint matched for this select's options; wire one in useFigmaScreenData.ts or add static <option>s. */}</select><div className="pointer-events-none absolute inset-0"><ChevronDown data-figma-node="5339:8836" data-figma-component="5111:6287" className="box-border w-[16px] h-[16px] absolute left-[359px] top-[8px] overflow-hidden" /></div></div>
          </div>
          <div data-figma-node="5329:12275" className="box-border w-[120px] shrink-0 h-auto relative flex flex-col items-start gap-1.5">
            {/* LUNA-UNRESOLVED-ACTION: no prototype reaction or submit binding found for this control (node 5329:12277) — wire manually */}
<Button data-figma-node="5329:12277" type="button" data-figma-unresolved-action="true" {...figmaUnresolvedActionProps("5329:12277")} className="p-0 box-border self-stretch min-w-0 h-[36px] shrink-0 rounded-[6px] border-[#a21d35] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center whitespace-nowrap bg-transparent hover:bg-[#ffffff] hover:text-[#0b0b0b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 shadow-none"><span className="font-onest text-[12px] font-[700] leading-[15px] text-left whitespace-nowrap text-primary">RESET</span></Button>
          </div>
        </div>
        <div data-figma-node="5329:12279" role="table" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[12px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.039)] relative flex flex-col items-start border-[#e2d9d0] border-[1px] bg-surface overflow-x-auto overflow-y-hidden max-w-full">
          <div data-figma-node="5329:12280" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-start border-b border-[#e2d9d0] pt-[16px] pr-[16px] pb-[15px] pl-[16px] bg-color-16 min-w-[1360px]">
            <p data-figma-node="5329:12281" role="columnheader" className="box-border flex-1 min-w-[162px] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left text-text-secondary">Timestamp</p>
            <p data-figma-node="5329:12282" role="columnheader" className="box-border flex-1 min-w-[162px] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left text-text-secondary">User</p>
            <p data-figma-node="5329:12283" role="columnheader" className="box-border flex-1 min-w-[162px] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left text-text-secondary">Action</p>
            <p data-figma-node="5329:12284" role="columnheader" className="box-border flex-1 min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left text-text-secondary">Resource</p>
            <p data-figma-node="5329:12285" role="columnheader" className="box-border w-[120px] shrink-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-text-secondary">Status</p>
          </div>
          <div data-figma-node="5329:12286" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center border-b border-[#e5e7eb] pt-[16px] pr-[16px] pb-[15px] pl-[16px] min-w-[1360px]">
            <p data-figma-node="5329:12287" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[500] leading-[17px] text-left text-text-primary">Sep 18, 03:54 PM</p>
            <div data-figma-node="5329:12288" role="cell" className="box-border flex-1 min-w-[162px] h-auto relative flex flex-row items-center gap-2">
              <img data-figma-node="5329:12289" src="/assets/figma/5329-12289.png" alt="" aria-hidden="true" width={24} height={24} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[24px] shrink-0 h-[24px] rounded-full max-w-none object-cover object-top" />
              <p data-figma-node="5329:12290" className="box-border w-max max-w-[min(74px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Amy Morse</p>
            </div>
            <p data-figma-node="5329:12291" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left text-primary">Created campaign</p>
            <p data-figma-node="5329:12292" role="cell" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left truncate text-text-primary">Great Prosser Balloon Rally Boost</p>
            <div data-figma-node="5329:12293" role="cell" className="box-border w-[120px] shrink-0 h-auto relative flex flex-row items-start">
              <div data-figma-node="5329:12294" className="box-border w-max max-w-[min(77px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-32">
                <p data-figma-node="5329:12295" className="box-border w-max max-w-[min(57px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-accent">SUCCESS</p>
              </div>
            </div>
          </div>
          <div data-figma-node="5329:12296" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center border-b border-[#e5e7eb] pt-[16px] pr-[16px] pb-[15px] pl-[16px] min-w-[1360px]">
            <p data-figma-node="5329:12297" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[500] leading-[17px] text-left text-text-primary">Sep 18, 01:12 PM</p>
            <div data-figma-node="5329:12298" role="cell" className="box-border flex-1 min-w-[162px] h-auto relative flex flex-row items-center gap-2">
              <img data-figma-node="5329:12299" src="/assets/figma/5329-12299.png" alt="" aria-hidden="true" width={24} height={24} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[24px] shrink-0 h-[24px] rounded-full max-w-none object-cover object-top" />
              <p data-figma-node="5329:12300" className="box-border w-max max-w-[min(74px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Amy Morse</p>
            </div>
            <p data-figma-node="5329:12301" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left text-primary">Updated event</p>
            <p data-figma-node="5329:12302" role="cell" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left truncate text-text-primary">C5-M9-Y26 Balloon Launch</p>
            <div data-figma-node="5329:12303" role="cell" className="box-border w-[120px] shrink-0 h-auto relative flex flex-row items-start">
              <div data-figma-node="5329:12304" className="box-border w-max max-w-[min(77px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-32">
                <p data-figma-node="5329:12305" className="box-border w-max max-w-[min(57px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-accent">SUCCESS</p>
              </div>
            </div>
          </div>
          <div data-figma-node="5329:12306" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center border-b border-[#e5e7eb] pt-[16px] pr-[16px] pb-[15px] pl-[16px] min-w-[1360px]">
            <p data-figma-node="5329:12307" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[500] leading-[17px] text-left text-text-primary">Sep 17, 11:45 AM</p>
            <div data-figma-node="5329:12308" role="cell" className="box-border flex-1 min-w-[162px] h-auto relative flex flex-row items-center gap-2">
              <img data-figma-node="5329:12309" src="/assets/figma/5329-12309.png" alt="" aria-hidden="true" width={24} height={24} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[24px] shrink-0 h-[24px] rounded-full max-w-none object-cover object-top" />
              <p data-figma-node="5329:12310" className="box-border w-max max-w-[min(75px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Devon Clay</p>
            </div>
            <p data-figma-node="5329:12311" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left text-primary">Deleted draft</p>
            <p data-figma-node="5329:12312" role="cell" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left truncate text-text-primary">Old Winter Promo Schedule</p>
            <div data-figma-node="5329:12313" role="cell" className="box-border w-[120px] shrink-0 h-auto relative flex flex-row items-start">
              <div data-figma-node="5329:12314" className="box-border w-max max-w-[min(77px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-32">
                <p data-figma-node="5329:12315" className="box-border w-max max-w-[min(57px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-accent">SUCCESS</p>
              </div>
            </div>
          </div>
          <div data-figma-node="5329:12316" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center border-b border-[#e5e7eb] pt-[16px] pr-[16px] pb-[15px] pl-[16px] min-w-[1360px]">
            <p data-figma-node="5329:12317" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[500] leading-[17px] text-left text-text-primary">Sep 16, 09:30 AM</p>
            <div data-figma-node="5329:12318" role="cell" className="box-border flex-1 min-w-[162px] h-auto relative flex flex-row items-center gap-2">
              <img data-figma-node="5329:12319" src="/assets/figma/5329-12319.png" alt="" aria-hidden="true" width={24} height={24} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[24px] shrink-0 h-[24px] rounded-full max-w-none object-cover object-top" />
              <p data-figma-node="5329:12320" className="box-border w-max max-w-[min(74px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Amy Morse</p>
            </div>
            <p data-figma-node="5329:12321" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left text-primary">Exported report</p>
            <p data-figma-node="5329:12322" role="cell" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left truncate text-text-primary">Q3_Performance_Review.pdf</p>
            <div data-figma-node="5329:12323" role="cell" className="box-border w-[120px] shrink-0 h-auto relative flex flex-row items-start">
              <div data-figma-node="5329:12324" className="box-border w-max max-w-[min(77px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-32">
                <p data-figma-node="5329:12325" className="box-border w-max max-w-[min(57px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-accent">SUCCESS</p>
              </div>
            </div>
          </div>
          <div data-figma-node="5329:12326" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center border-b border-[#e5e7eb] pt-[16px] pr-[16px] pb-[15px] pl-[16px] min-w-[1360px]">
            <p data-figma-node="5329:12327" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[500] leading-[17px] text-left text-text-primary">Sep 15, 05:22 PM</p>
            <div data-figma-node="5329:12328" role="cell" className="box-border flex-1 min-w-[162px] h-auto relative flex flex-row items-center gap-2">
              <img data-figma-node="5329:12329" src="/assets/figma/5329-12329.png" alt="" aria-hidden="true" width={24} height={24} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[24px] shrink-0 h-[24px] rounded-full max-w-none object-cover object-top" />
              <p data-figma-node="5329:12330" className="box-border w-max max-w-[min(51px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">System</p>
            </div>
            <p data-figma-node="5329:12331" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left text-primary">Backup executed</p>
            <p data-figma-node="5329:12332" role="cell" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left truncate text-text-primary">Main Database Snap</p>
            <div data-figma-node="5329:12333" role="cell" className="box-border w-[120px] shrink-0 h-auto relative flex flex-row items-start">
              <div data-figma-node="5329:12334" className="box-border w-max max-w-[min(77px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-32">
                <p data-figma-node="5329:12335" className="box-border w-max max-w-[min(57px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-accent">SUCCESS</p>
              </div>
            </div>
          </div>
          <div data-figma-node="5329:12336" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center border-b border-[#e5e7eb] pt-[16px] pr-[16px] pb-[15px] pl-[16px] min-w-[1360px]">
            <p data-figma-node="5329:12337" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[500] leading-[17px] text-left text-text-primary">Sep 15, 02:10 PM</p>
            <div data-figma-node="5329:12338" role="cell" className="box-border flex-1 min-w-[162px] h-auto relative flex flex-row items-center gap-2">
              <img data-figma-node="5329:12339" src="/assets/figma/5329-12339.png" alt="" aria-hidden="true" width={24} height={24} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[24px] shrink-0 h-[24px] rounded-full max-w-none object-cover object-top" />
              <p data-figma-node="5329:12340" className="box-border w-max max-w-[min(74px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Amy Morse</p>
            </div>
            <p data-figma-node="5329:12341" role="cell" className="box-border flex-1 min-w-[162px] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left text-primary">Failed Login</p>
            <p data-figma-node="5329:12342" role="cell" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left truncate text-text-primary">Unknown IP Alert</p>
            <div data-figma-node="5329:12343" role="cell" className="box-border w-[120px] shrink-0 h-auto relative flex flex-row items-start">
              <div data-figma-node="5329:12344" className="box-border w-max max-w-[min(63px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-28">
                <p data-figma-node="5329:12345" className="box-border w-max max-w-[min(43px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-primary">FAILED</p>
              </div>
            </div>
          </div>
        </div>
        <Pagination6537E1 data-figma-node="5354:14483" className="box-border self-stretch min-w-0 h-auto shrink-0" />
      </div>
    </section>
  );
}
