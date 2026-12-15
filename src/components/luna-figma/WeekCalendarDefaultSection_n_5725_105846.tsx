/**
 * Luna generated layout
 * Figma node: 5725:105846
 * Section: WeekCalendarDefaultSection_n_5725_105846
 * Route: /week-calendar-default
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import { openFigmaDialog, formatEventRange, useFigmaScreenData, usePublishedItems } from "./useFigmaScreenData";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { FiRrELearning } from "./FiRrELearning";

export function WeekCalendarDefaultSection_n_5725_105846() {
  const screenData = useFigmaScreenData();
  const events = usePublishedItems("GET", "/api/v1/marketing-team-member/events");
  const items = events.items;
  const loaded = events.loaded;
  const error = events.error;
  return (
    <section data-figma-node="5725:105846" className="relative box-border w-full md:w-[408px] max-w-full md:shrink-0 md:min-h-[52px] rounded-[0px_8px_8px_0px] flex flex-col items-start gap-1 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)] z-[3]">
      {!loaded && !error ? (
        <div className="box-border w-full pt-[7px] pr-[7px] pb-[7px] pl-[8px]">
          <Skeleton className="h-[15px] w-full rounded-[8px]" />
        </div>
      ) : null}
      {loaded && error ? (
        <div className="box-border w-full flex flex-row items-center justify-between gap-3 pt-[7px] pr-[7px] pb-[7px] pl-[8px]">
          <p className="box-border flex-1 min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[600] leading-[15px] text-left text-text-primary">{error}</p>
          <Button type="button" onClick={() => screenData.reload()} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">Retry</Button>
        </div>
      ) : null}
      {loaded && !error && items.length === 0 ? (
        <div className="box-border w-full flex flex-row items-center justify-between gap-3 pt-[7px] pr-[7px] pb-[7px] pl-[8px]">
          <p className="box-border flex-1 min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[600] leading-[15px] text-left truncate text-text-primary">No events this period.</p>
          <Button type="button" onClick={() => screenData.reload()} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">Clear</Button>
        </div>
      ) : null}
      {loaded && !error
        ? items.map((item, index) => {
            const id = String(item.id ?? index);
            const title = String(item.title ?? item.event_title ?? item.name ?? "");
            const range = formatEventRange(item.start_date, item.end_date);
            const code = String(item.campaign_code ?? item.subtitle ?? "");
            return (
              <Button
                key={id}
                data-figma-node={index === 0 ? "5725:105847" : undefined}
                type="button"
                data-figma-action="act_c77f170c369e"
                data-figma-overlay-opens="5279:24732"
                onClick={(e) => { e.preventDefault(); openFigmaDialog("act_c77f170c369e"); }}
                className="p-0 box-border w-[565px] shrink-0 h-auto rounded-[0px_8px_8px_0px] relative flex flex-row items-start border-t border-r border-b border-[#2a9d8f] pt-[7px] pr-[7px] pb-[7px] pl-[8px] bg-color-25 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 justify-start hover:bg-color-25 shadow-none"
              >
                <div data-figma-node="5725:105848" className="box-border flex-1 min-w-0 h-auto relative flex flex-col items-start gap-1">
                  <div data-figma-node="5725:105849" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center gap-1.5">
                    <div data-figma-node="5725:105850" className="box-border w-[14px] shrink-0 h-[14px] relative flex flex-row items-center gap-1">
                      <FiRrELearning data-figma-node="5725:105853" data-figma-component="5121:8577" className="box-border w-[14px] shrink-0 h-[14px] overflow-hidden" />
                    </div>
                    <p data-figma-node="5725:105854" className="box-border flex-1 min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[600] leading-[15px] text-left truncate text-text-primary">{title}</p>
                    <div data-figma-node="5725:105855" className="box-border w-[14px] shrink-0 h-[14px] rotate-[90deg] origin-center relative flex flex-row items-center justify-center gap-0.5">
                      <svg data-figma-node="5725:105856" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#231f20" /></svg>
                      <svg data-figma-node="5725:105857" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#231f20" /></svg>
                      <svg data-figma-node="5725:105858" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#231f20" /></svg>
                    </div>
                  </div>
                  <div data-figma-node="5725:105859" className="box-border w-max max-w-[min(134px,100%)] h-auto shrink-0 relative flex flex-row items-center gap-1">
                    <p data-figma-node="5725:105860" className="box-border w-max max-w-[min(62px,100%)] h-auto min-h-[13px] font-onest text-[10px] font-[500] leading-[13px] text-left truncate min-w-0 text-color-14">{range}</p>
                    {code ? (
                      <div data-figma-node="5725:105861" className="box-border w-max max-w-[min(72px,100%)] h-auto rounded-[100px] relative flex flex-row items-center justify-center gap-2.5 pt-[2px] pr-[6px] pb-[2px] pl-[6px] bg-surface">
                        <p data-figma-node="5725:105862" className="box-border w-max max-w-[min(60px,100%)] h-auto min-h-[13px] font-onest text-[10px] font-[500] leading-[13px] text-left truncate min-w-0 text-color-14">{code}</p>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Button>
            );
          })
        : null}
    </section>
  );
}
