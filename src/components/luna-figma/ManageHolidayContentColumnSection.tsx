/**
 * Luna generated layout
 * Figma node: 5621:28294
 * Section: Content Column
 * Route: /marketing-team-member-manage-holiday
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import { Actions65AFF5 } from "./Actions65AFF5";
import { ActionsF262E3 } from "./ActionsF262E3";
import { Calendar } from "./Calendar";
import { PaginationB3EBDA } from "./PaginationB3EBDA";
import { StatusColumn05310C } from "./StatusColumn05310C";
import { StatusColumnA03B73 } from "./StatusColumnA03B73";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  deletePublishedHoliday,
  formatHolidayDate,
  useFigmaScreenData,
  usePublishedItems,
} from "./useFigmaScreenData";

export function ManageHolidayContentColumnSection() {
  const screenData = useFigmaScreenData();
  const { items, loaded, error } = usePublishedItems("GET", "/api/v1/marketing-team-member/holidays");
  const search = (screenData.values["search-users"] ?? "").trim();
  return (
    <section data-figma-node="5621:28294" className="relative box-border w-full min-w-0 min-h-[601px] flex flex-col items-start z-[2]">
      <div data-figma-node="5621:28295" className="box-border self-stretch min-w-0 flex-1 min-h-0 relative flex flex-col items-start gap-6 pr-[40px] pb-[40px] pl-[40px]">
        <div data-figma-node="5621:28296" role="table" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[12px] shadow-[0px_4px_12px_0px_rgba(0,0,0,0.02)] relative flex flex-col items-start overflow-x-auto border-[#e2d9d0] border-[1px] bg-surface overflow-y-hidden max-w-full">
          <div data-figma-node="5621:28297" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-start gap-5 flex-wrap gap-y-3 border-b border-[#e2d9d0] pt-[14px] pr-[24px] pb-[13px] pl-[24px] bg-color-9 min-w-[1360px]">
            <p data-figma-node="5621:28298" role="columnheader" className="box-border flex-1 min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left text-text-primary">Holiday Name</p>
            <p data-figma-node="5621:28299" role="columnheader" className="box-border w-[150px] shrink-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-text-primary">START DATE</p>
            <p data-figma-node="5621:28300" role="columnheader" className="box-border w-[150px] shrink-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-text-primary">END DATE</p>
            <p data-figma-node="5621:28301" role="columnheader" className="box-border w-[100px] shrink-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-text-primary">Status</p>
            <p data-figma-node="5621:28303" role="columnheader" className="box-border w-[100px] shrink-0 h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-right whitespace-nowrap text-text-primary">Actions</p>
          </div>
          {!loaded && !error ? (
            <div data-figma-node="5621:28304" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center gap-5 flex-wrap gap-y-3 border-b border-[#e2d9d0] pt-[12px] pr-[24px] pb-[11px] pl-[24px] min-w-[1360px]">
              <Skeleton className="h-[18px] w-[240px]" />
              <Skeleton className="h-[18px] w-[150px]" />
              <Skeleton className="h-[18px] w-[150px]" />
            </div>
          ) : null}
          {loaded && error ? (
            <div data-figma-node="5621:28304" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center gap-5 flex-wrap gap-y-3 border-b border-[#e2d9d0] pt-[12px] pr-[24px] pb-[11px] pl-[24px] min-w-[1360px]">
              <p className="box-border flex-1 min-w-0 h-auto min-h-[18px] font-onest text-[14px] font-[600] leading-[18px] text-left text-text-primary">{error}</p>
              <Button type="button" onClick={() => screenData.reload()} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none">Retry</Button>
            </div>
          ) : null}
          {loaded && !error && items.length === 0 ? (
            <div data-figma-node="5621:28304" role="row" className="box-border self-stretch h-auto shrink-0 relative flex flex-row items-center gap-5 flex-wrap gap-y-3 border-b border-[#e2d9d0] pt-[12px] pr-[24px] pb-[11px] pl-[24px] min-w-[1360px]">
              <p className="box-border flex-1 min-w-0 h-auto min-h-[18px] font-onest text-[14px] font-[600] leading-[18px] text-left text-text-primary">{search ? "No holidays match your search." : "No holidays yet."}</p>
              {search ? (
                <Button type="button" onClick={() => screenData.setField("search-users", "")} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none">Clear search</Button>
              ) : null}
            </div>
          ) : null}
          {items.map((item, index) => {
            const id = String(item.id ?? index);
            const name = String(item.holiday_name ?? item.name ?? "");
            const start = formatHolidayDate(item.start_date);
            const end = formatHolidayDate(item.end_date);
            const inactive = item.status === "inactive";
            const last = index === items.length - 1;
            return (
              <div
                key={id}
                data-figma-node={index === 0 ? "5621:28304" : undefined}
                role="row"
                className={`box-border self-stretch h-auto shrink-0 relative flex flex-row items-center gap-5 flex-wrap gap-y-3 pt-[12px] pr-[24px] pb-[12px] pl-[24px] min-w-[1360px] ${last ? "border-[#e2d9d0] border-[0px]" : "border-b border-[#e2d9d0] pb-[11px]"}`}
              >
                <div data-figma-node="5621:28305" role="cell" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center gap-3">
                  <div data-figma-node="5621:28472" className="box-border w-[32px] shrink-0 h-[32px] rounded-[20px] relative flex flex-row items-center justify-center bg-color-18">
                    <Calendar data-figma-node="5621:28473" data-figma-component="5111:8245" className="box-border w-[16px] shrink-0 h-[16px] overflow-hidden" />
                  </div>
                  <p data-figma-node="5621:28307" className="box-border flex-1 min-w-0 h-auto min-h-[18px] font-onest text-[14px] font-[600] leading-[18px] text-left text-text-primary">{name}</p>
                </div>
                <p data-figma-node="5621:28308" role="cell" className="box-border w-[150px] shrink-0 h-auto min-h-[18px] font-onest text-[14px] font-[400] leading-[18px] text-left whitespace-nowrap text-text-secondary">{start}</p>
                <p data-figma-node="5621:28498" role="cell" className="box-border w-[150px] shrink-0 h-auto min-h-[18px] font-onest text-[14px] font-[400] leading-[18px] text-left whitespace-nowrap text-text-secondary">{end}</p>
                {inactive ? (
                  <StatusColumn05310C data-figma-node="5621:28356" className="box-border w-[100px] shrink-0 h-auto" />
                ) : (
                  <StatusColumnA03B73 data-figma-node="5621:28311" className="box-border w-[100px] shrink-0 h-auto" />
                )}
                <div
                  className="box-border w-[100px] shrink-0 h-auto"
                  onClick={(event) => {
                    const button = (event.target as HTMLElement).closest("button");
                    const label = button?.getAttribute("aria-label");
                    if (label === "Delete") {
                      event.preventDefault();
                      void deletePublishedHoliday(id);
                    }
                  }}
                >
                  {inactive ? (
                    <Actions65AFF5 data-figma-node="5621:28359" className="box-border w-[100px] shrink-0 h-auto" />
                  ) : (
                    <ActionsF262E3 data-figma-node="5621:28314" className="box-border w-[100px] shrink-0 h-auto" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <PaginationB3EBDA data-figma-node="5621:28394" className="box-border self-stretch min-w-0 h-auto shrink-0" />
      </div>
    </section>
  );
}
