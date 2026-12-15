/**
 * Luna generated layout
 * Figma node: 5602:71493
 * Section: WeekCalendarDefaultSection_n_5602_71493
 * Route: /week-calendar-default
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
"use client";

import { useSyncExternalStore } from "react";
import { deletePublishedCalendarNote, openCreateActivityModal, openFigmaDialog, useFigmaScreenData, usePublishedItems } from "./useFigmaScreenData";
import { getFigmaMonth, subscribeFigmaMonth } from "./FigmaPatterns";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CardC455BB } from "./CardC455BB";
import { Memo } from "./Memo";
import { Shared3A220F } from "./Shared3A220F";
import { Variant49 } from "./Variant49";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const NOTE_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];

function useCalendarMonth(): { year: number; month: number } {
  const key = useSyncExternalStore(subscribeFigmaMonth, () => getFigmaMonth()?.key ?? "", () => "");
  if (key) {
    const [year, month] = key.split("-").map(Number);
    return { year, month: month - 1 };
  }
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() };
}

function isoDay(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function dateKey(value: unknown): string {
  return typeof value === "string" && value ? value.slice(0, 10) : "";
}

function formatNoteDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return `${NOTE_MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function isNoteItem(item: Record<string, unknown>): boolean {
  return String(item.item_type ?? "").toLowerCase().includes("note");
}

function monthCells(year: number, month: number): Array<number | null> {
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const lastDay = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = Array.from({ length: firstWeekday }, () => null);
  for (let day = 1; day <= lastDay; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function WeekCalendarDefaultSection_n_5602_71493() {
  const screenData = useFigmaScreenData();
  const { year, month } = useCalendarMonth();
  const events = usePublishedItems("GET", "/api/v1/marketing-team-member/events");
  const calendar = usePublishedItems("GET", "/api/v1/marketing-team-member/calendar");
  const eventItems = events.items;
  const noteItems = calendar.items.filter(isNoteItem);
  const loaded = events.loaded;
  const notesLoaded = calendar.loaded;
  const error = events.error;
  const notesError = calendar.error;
  const lastDay = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const weeks: Array<Array<number | null>> = [];
  const cells = monthCells(year, month);
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const eventsByDay = new Map<number, Record<string, unknown>[]>();
  for (const item of eventItems) {
    const key = dateKey(item.start_date);
    if (!key.startsWith(isoDay(year, month, 1).slice(0, 8))) continue;
    const day = Number.parseInt(key.slice(8, 10), 10);
    if (!Number.isFinite(day)) continue;
    const list = eventsByDay.get(day) ?? [];
    list.push(item);
    eventsByDay.set(day, list);
  }
  return (
    <section data-figma-node="5602:71493" className="relative box-border w-full min-w-0 flex-1 md:min-h-[757px] flex flex-row items-start max-[1439px]:flex-wrap max-[1439px]:gap-y-3 z-[2]">
      <div data-figma-node="5602:71494" className="box-border flex-1 min-w-0 max-[1439px]:min-w-[min(1350px,100%)] h-auto relative flex flex-row items-start gap-5 pt-[20px] pr-[20px] pb-[40px] pl-[20px]">
        <div data-figma-node="5602:71495" className="box-border flex-1 min-w-0 h-[697px] max-[1439px]:h-auto max-[1439px]:min-h-[697px] relative flex flex-col items-start">
          <div data-figma-node="5602:71496" className="box-border self-stretch min-w-0 h-[695px] max-[1439px]:h-auto max-[1439px]:min-h-[695px] shrink-0 relative flex flex-row items-start">
            <div data-figma-node="5602:71497" className="box-border w-max max-w-[min(36px,100%)] h-[695px] max-[1439px]:h-auto max-[1439px]:min-h-[695px] overflow-hidden rounded-[0px_0px_0px_10px] relative flex flex-col items-start">
              <div data-figma-node="5602:71502" className="box-border w-max max-w-[min(36px,100%)] h-[617px] max-[1439px]:h-auto max-[1439px]:min-h-[617px] shrink-0 relative flex flex-row items-start pt-[34px] pb-[34px]">
                <CardC455BB data-figma-node="5602:71503" className="box-border w-[16px] shrink-0 h-[977px] max-[1439px]:h-auto max-[1439px]:min-h-[977px] rounded-[0px_0px_0px_10px] pt-[10px] pb-[10px] bg-color-37" />
                <div data-figma-node="5602:71511" className="box-border w-max max-w-[min(20px,100%)] h-[540px] max-[1439px]:h-auto max-[1439px]:min-h-[540px] relative flex flex-col items-start">
                  <Shared3A220F data-figma-node="5602:71512" className="box-border w-[16px] h-[180px] max-[1439px]:h-auto max-[1439px]:min-h-[180px] shrink-0 pt-[10px] pb-[10px] bg-color-35" />
                  <div data-figma-node="5602:71520" className="box-border w-[16px] h-[360px] max-[1439px]:h-auto max-[1439px]:min-h-[360px] shrink-0 relative flex flex-col items-center gap-2.5 pt-[10px] pb-[10px] bg-color-36">
                    <div data-figma-node="5602:71521" className="box-border w-[16px] h-[16px] shrink-0 rotate-[-90deg] origin-center relative flex flex-row items-center justify-center gap-0.5">
                      <svg data-figma-node="5602:71522" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#ffffff" /></svg>
                      <svg data-figma-node="5602:71523" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#ffffff" /></svg>
                      <svg data-figma-node="5602:71524" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#ffffff" /></svg>
                    </div>
                    <div data-figma-node="5602:71525" className="box-border w-max max-w-[min(18px,100%)] h-[324px] max-[1439px]:h-auto max-[1439px]:min-h-[324px] shrink-0 relative flex flex-col items-start justify-center gap-2.5">
                      <p data-figma-node="5602:71526" className="box-border w-[14px] h-[61px] shrink-0 [writing-mode:vertical-rl] whitespace-nowrap rotate-180 font-onest text-[11px] font-[500] leading-[14px] uppercase text-left truncate min-w-0 text-surface">{`${SHORT_MONTHS[month]} 1 - ${lastDay}`}</p>
                      <p data-figma-node="5602:71527" className="box-border w-[14px] h-[68px] shrink-0 [writing-mode:vertical-rl] whitespace-nowrap rotate-180 font-onest text-[11px] font-[700] leading-[14px] uppercase text-left text-surface">World Cup</p>
                    </div>
                  </div>
                  <div data-figma-node="5602:71528" className="box-border w-[16px] h-[360px] max-[1439px]:h-auto max-[1439px]:min-h-[360px] shrink-0 relative flex flex-col items-center gap-2.5 pt-[10px] pb-[10px] bg-color-33">
                    <div data-figma-node="5602:71533" className="box-border w-max max-w-[min(18px,100%)] h-[324px] max-[1439px]:h-auto max-[1439px]:min-h-[324px] shrink-0 relative flex flex-col items-start justify-center gap-2.5">
                      <p data-figma-node="5602:71535" className="box-border w-[14px] h-[68px] shrink-0 [writing-mode:vertical-rl] whitespace-nowrap rotate-180 font-onest text-[11px] font-[700] leading-[14px] uppercase text-left text-surface">World Cup</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div data-figma-node="5602:71536" className="box-border flex-1 min-w-0 h-[695px] max-[1439px]:h-auto max-[1439px]:min-h-[695px] overflow-hidden rounded-[0px_10px_10px_0px] relative flex flex-col items-start border-[#e5e7eb] border-[1px] bg-surface">
              <div data-figma-node="5602:71554" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[0px_10px_0px_0px] relative flex flex-row items-start border-b border-[#e5e7eb] bg-color-16">
                <div data-figma-node="5602:71557" data-figma-unresolved-action="5602:71557" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center justify-center border-r border-[#e5e7eb] pt-[10px] pr-[9px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71558" className="box-border w-max max-w-[min(34px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Mon</p>
                </div>
                <div data-figma-node="5602:71559" data-figma-unresolved-action="5602:71559" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center justify-center border-r border-[#e5e7eb] pt-[10px] pr-[9px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71560" className="box-border w-max max-w-[min(28px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Tue</p>
                </div>
                <div data-figma-node="5602:71561" data-figma-unresolved-action="5602:71561" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center justify-center border-r border-[#e5e7eb] pt-[10px] pr-[9px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71562" className="box-border w-max max-w-[min(33px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Wed</p>
                </div>
                <div data-figma-node="5602:71563" data-figma-unresolved-action="5602:71563" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center justify-center border-r border-[#e5e7eb] pt-[10px] pr-[9px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71564" className="box-border w-max max-w-[min(29px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Thu</p>
                </div>
                <div data-figma-node="5602:71565" data-figma-unresolved-action="5602:71565" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center justify-center border-r border-[#e5e7eb] pt-[10px] pr-[9px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71566" className="box-border w-max max-w-[min(24px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Fri</p>
                </div>
                <div data-figma-node="5602:71567" data-figma-unresolved-action="5602:71567" className="box-border flex-1 min-w-0 h-auto relative flex flex-row items-center justify-center border-r border-[#e5e7eb] pt-[10px] pr-[9px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71568" className="box-border w-max max-w-[min(27px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Sat</p>
                </div>
                <div data-figma-node="5602:71569" className="box-border flex-1 min-w-0 h-auto rounded-[0px_10px_0px_0px] relative flex flex-row items-center justify-center pt-[10px] pr-[10px] pb-[10px] pl-[10px]">
                  <p data-figma-node="5602:71570" className="box-border w-max max-w-[min(30px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-10">Sun</p>
                </div>
              </div>
              <div data-figma-node="5602:71571" className="box-border self-stretch min-w-0 h-auto shrink-0 overflow-x-auto relative flex flex-col items-start">
                {!loaded && !error ? (
                  <div className="box-border self-stretch min-w-0 h-[180px] max-[1439px]:h-auto max-[1439px]:min-h-[180px] shrink-0 min-h-[96px] relative flex flex-row items-start gap-2 bg-surface pt-[8px] pr-[12px] pb-[12px] pl-[12px]">
                    <Skeleton className="h-full w-full rounded-[8px]" />
                  </div>
                ) : null}
                {loaded && error ? (
                  <div className="box-border self-stretch min-w-0 h-auto shrink-0 min-h-[96px] relative flex flex-row items-center justify-between gap-3 bg-surface pt-[8px] pr-[12px] pb-[12px] pl-[12px]">
                    <p className="box-border flex-1 min-w-0 h-auto min-h-[18px] font-onest text-[14px] font-[600] leading-[18px] text-left text-text-primary">{error}</p>
                    <Button type="button" onClick={() => screenData.reload()} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">Retry</Button>
                  </div>
                ) : null}
                {loaded && !error && eventItems.length === 0 ? (
                  <div className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center bg-surface pt-[8px] pr-[12px] pb-[8px] pl-[12px]">
                    <p className="box-border flex-1 min-w-0 h-auto min-h-[18px] font-onest text-[14px] font-[600] leading-[18px] text-left text-text-primary">No events this period.</p>
                  </div>
                ) : null}
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} data-figma-node={weekIndex === 0 ? "5602:71575" : undefined} className="box-border self-stretch min-w-0 h-[180px] max-[1439px]:h-auto max-[1439px]:min-h-[180px] shrink-0 overflow-x-clip min-h-[96px] relative flex flex-row items-start bg-surface">
                    {week.map((day, dayIndex) => {
                      if (day === null) {
                        return (
                          <div key={`empty-${weekIndex}-${dayIndex}`} data-figma-node={weekIndex === 0 && dayIndex === 0 ? "5602:71579" : undefined} data-figma-component="5556:77518" className="box-border flex-1 min-w-[130px] h-[180px] relative flex flex-col items-start gap-2 border-t border-r border-l border-[#e5e7eb] pt-[7px] pr-[3px] pb-[8px] pl-[3px] bg-color-33" />
                        );
                      }
                      const dayEvents = eventsByDay.get(day) ?? [];
                      const isToday = isCurrentMonth && today.getDate() === day;
                      return (
                        <div
                          key={day}
                          data-figma-node={day === 1 ? "5602:71580" : undefined}
                          data-figma-component="5602:61866"
                          className="box-border flex-1 min-w-[130px] h-[180px] max-[1439px]:h-auto max-[1439px]:min-h-[180px] relative flex flex-col items-start gap-2 border-t border-r border-[#e5e7eb] pt-[7px] pr-[11px] pb-[12px] pl-[12px] bg-background"
                        >
                          <div data-figma-node="I5602:71580;5725:81426" className="box-border self-stretch min-w-0 h-[20px] max-[1439px]:h-auto max-[1439px]:min-h-[20px] shrink-0 relative flex flex-row items-center justify-between gap-5">
                            <Button
                              type="button"
                              data-figma-action="act_0ccd4ea35d40"
                              data-figma-overlay-opens="5217:16193"
                              aria-label={`Add activity on day ${day}`}
                              onClick={openCreateActivityModal}
                              className="p-0 box-border h-auto bg-transparent hover:bg-transparent rounded-none shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
                            >
                            {isToday ? (
                              <div data-figma-node="I5602:71613;5602:61889" className="box-border w-[20px] shrink-0 h-[20px] max-[1439px]:h-auto max-[1439px]:min-h-[20px] rounded-[100px] relative flex flex-col items-center justify-center gap-2.5 pr-[4px] pl-[4px] bg-primary">
                                <p data-figma-node="I5602:71580;5725:81428" className="box-border w-max max-w-[min(14px,100%)] h-auto min-h-[17px] shrink-0 font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-surface">{day}</p>
                              </div>
                            ) : (
                              <div data-figma-node="I5602:71580;5725:81427" className="box-border w-max max-w-[min(18px,100%)] h-auto relative flex flex-row items-center gap-2.5">
                                <p data-figma-node="I5602:71580;5725:81428" className="box-border w-max max-w-[min(18px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-color-23">{day}</p>
                              </div>
                            )}
                            </Button>
                            <img data-figma-node="I5602:71580;5725:81430" src="/assets/figma/I5602-71580-5725-81430.png" alt="" aria-hidden="true" width={46} height={16} decoding="async" onError={e => { const img = e.currentTarget as HTMLImageElement; img.onerror = null; img.src = "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3Crect width='1' height='1' fill='%23e5e7eb'/%3E%3C/svg%3E"; }} className="box-border w-[46px] shrink-0 h-auto max-w-none object-cover object-top" />
                          </div>
                          <div data-figma-node="I5602:71582;5602:61816" className="box-border self-stretch min-w-0 h-[130px] max-[1439px]:h-auto max-[1439px]:min-h-[130px] shrink-0 overflow-y-auto overflow-x-hidden relative flex flex-col items-start gap-1">
                            {!loaded && !error ? <Skeleton className="h-[36px] w-full rounded-[6px]" /> : null}
                            {dayEvents.map((item, index) => {
                              const id = String(item.id ?? `${day}-${index}`);
                              const title = String(item.title ?? item.name ?? "");
                              const code = String(item.campaign_code ?? item.subtitle ?? "");
                              return (
                                <Variant49
                                  key={id}
                                  data-figma-node={index === 0 ? "I5602:71582;5725:47922" : undefined}
                                  data-figma-component="5602:68955"
                                  className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[6px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)]"
                                  title={title}
                                  code={code}
                                />
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div data-figma-node="5602:73702" className="box-border w-[360px] shrink-0 h-[745px] max-[1439px]:h-auto max-[1439px]:min-h-[745px] relative flex flex-col items-start gap-4 border-l border-[#e2d9d0] pt-[20px] pr-[20px] pb-[20px] pl-[19px] bg-color-52">
        <div data-figma-node="5602:73703" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-between">
          <div data-figma-node="5602:73704" className="box-border w-max max-w-[min(168px,100%)] h-auto relative flex flex-row items-center gap-2">
            <Memo data-figma-node="5602:73705" data-figma-component="5111:6989" className="box-border w-[20px] shrink-0 h-[20px] overflow-hidden" />
            <p data-figma-node="5602:73706" className="box-border w-max max-w-[min(140px,100%)] h-auto min-h-[20px] font-onest text-[16px] font-[700] leading-[20px] text-left whitespace-nowrap text-text-primary">{`${MONTHS[month]} Notes`}</p>
          </div>
          <p data-figma-node="5602:73707" className="box-border w-max max-w-[min(47px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[500] leading-[15px] text-left whitespace-nowrap text-text-secondary">{notesLoaded ? `${noteItems.length} notes` : "0 notes"}</p>
        </div>
        <Button data-figma-node="5602:73708" type="button" data-figma-action="act_9e536ea73c9b" data-figma-overlay-opens="5549:55512" onClick={(e) => { e.preventDefault(); screenData.setField("note-id", ""); screenData.setField("title", ""); screenData.setField("description", ""); openFigmaDialog("act_9e536ea73c9b"); }} className="p-0 box-border self-stretch min-w-0 h-[36px] shrink-0 rounded-[6px] inline-flex items-center justify-center whitespace-nowrap bg-primary hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 hover:bg-primary shadow-none gap-1.5"><div data-figma-node="5602:73709" data-figma-component="5121:7331" className="box-border w-[24px] h-[24px] overflow-hidden relative block">
  <div data-figma-node="I5602:73709;403:2305" className="box-border absolute left-[25%] w-[50%] top-[25%] h-[50%] block">
    <svg data-figma-node="I5602:73709;403:2306" viewBox="0 0 12 12" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[0%] w-[100%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M7 5L7 0L5 0L5 5L0 5L0 7L5 7L5 12L7 12L7 7L12 7L12 5L7 5Z" fill="#ffffff" /></svg>
  </div>
</div><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-surface">Add Note</span></Button>
        <div data-figma-node="5602:73711" className="box-border self-stretch min-w-0 flex-1 min-h-0 overflow-hidden relative flex flex-col items-start gap-3">
          {!notesLoaded && !notesError ? <Skeleton className="h-[88px] w-full rounded-[8px]" /> : null}
          {notesLoaded && notesError ? (
            <div className="box-border self-stretch min-w-0 flex flex-row items-center justify-between gap-3">
              <p className="font-onest text-[14px] font-[500] leading-[18px] text-text-primary">{notesError}</p>
              <Button type="button" onClick={() => screenData.reload()} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">Retry</Button>
            </div>
          ) : null}
          {notesLoaded && !notesError && noteItems.length === 0 ? (
            <p className="font-onest text-[14px] font-[500] leading-[18px] text-text-secondary">No notes this period.</p>
          ) : null}
          {noteItems.map((item, index) => {
            const id = String(item.id ?? index);
            const title = String(item.title ?? item.name ?? "");
            const description = String(item.description ?? "");
            const when = formatNoteDate(item.start_date ?? item.end_date);
            return (
              <div key={id} data-figma-node={index === 0 ? "5602:73712" : undefined} className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)] relative flex flex-col items-start gap-2.5 pt-[12px] pr-[12px] pb-[12px] pl-[12px] bg-surface">
                <div data-figma-node="5602:73713" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-between">
                  <p data-figma-node="5602:73714" className="box-border flex-1 min-w-0 h-auto min-h-[17px] font-onest text-[13px] font-[700] leading-[17px] text-left truncate text-text-primary">{title}</p>
                  <div data-figma-node={index === 0 ? "5602:73715" : undefined} className="box-border w-max max-w-[min(68px,100%)] h-auto relative flex flex-row items-center gap-2">
                    <div data-figma-node={index === 0 ? "5602:73716" : undefined} className="box-border w-[28px] shrink-0 h-[28px] rounded-[6px] pt-[6px] pr-[6px] pb-[6px] pl-[6px] bg-color-9 flex flex-row items-center justify-center">
                      <Button type="button" aria-label="Edit" onClick={(e) => { e.preventDefault(); screenData.setField("note-id", id); screenData.setField("title", title); screenData.setField("description", description); openFigmaDialog("act_9e536ea73c9b"); }} className="p-0 inline-flex items-center justify-center gap-0 bg-transparent hover:bg-transparent rounded-none shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">
                        <div data-figma-node={index === 0 ? "5602:73717" : undefined} data-figma-component="5121:9154" className="box-border w-[16px] h-[16px] overflow-hidden relative block">
                          <svg data-figma-node="I5602:73717;403:839" viewBox="0 0 15.94 15.94" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[0%] w-[100%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M15.2353 0.706709C14.7821 0.254173 14.1678 1.4803e-16 13.5273 0C12.8869 8.51171e-16 12.2726 0.254173 11.8193 0.706709L0.976677 11.5494C0.666178 11.8581 0.419985 12.2254 0.252342 12.6299C0.0846994 13.0344 -0.00106532 13.4682 9.98748e-06 13.906L9.98748e-06 15.2747C9.98748e-06 15.4515 0.0702479 15.6211 0.195272 15.7461C0.320296 15.8711 0.489866 15.9414 0.666677 15.9414L2.03534 15.9414C2.47319 15.9426 2.90692 15.857 3.31145 15.6895C3.71597 15.5219 4.08325 15.2758 4.39201 14.9654L15.2353 4.12204C15.6877 3.66884 15.9417 3.05469 15.9417 2.41438C15.9417 1.77406 15.6877 1.15991 15.2353 0.706709L15.2353 0.706709ZM3.44934 14.0227C3.07335 14.3962 2.56532 14.6065 2.03534 14.608L1.33334 14.608L1.33334 13.906C1.33267 13.6433 1.38411 13.3831 1.4847 13.1403C1.58529 12.8976 1.73302 12.6773 1.91934 12.492L10.148 4.26337L11.6813 5.79671L3.44934 14.0227ZM14.292 3.17938L12.6213 4.85071L11.088 3.32071L12.7593 1.64938C12.86 1.54891 12.9795 1.46927 13.111 1.41498C13.2424 1.3607 13.3833 1.33284 13.5255 1.33299C13.6678 1.33314 13.8086 1.36131 13.9399 1.41588C14.0712 1.47045 14.1905 1.55036 14.291 1.65104C14.3915 1.75172 14.4711 1.8712 14.5254 2.00266C14.5797 2.13413 14.6076 2.27499 14.6074 2.41722C14.6072 2.55945 14.5791 2.70025 14.5245 2.8316C14.4699 2.96294 14.39 3.08225 14.2893 3.18271L14.292 3.17938Z" fill="#231f20" /></svg>
                        </div>
                      </Button>
                    </div>
                    <div data-figma-node={index === 0 ? "5602:73718" : undefined} className="box-border w-[28px] shrink-0 h-[28px] rounded-[6px] pt-[6px] pr-[6px] pb-[6px] pl-[6px] bg-color-9 flex flex-row items-center justify-center">
                      <Button type="button" aria-label="Delete" disabled={screenData.submitting} onClick={(e) => { e.preventDefault(); void deletePublishedCalendarNote(id); }} className="p-0 inline-flex items-center justify-center gap-0 bg-transparent hover:bg-transparent rounded-none shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50">
                        <div data-figma-node={index === 0 ? "5602:73719" : undefined} data-figma-component="5121:9660" className="box-border w-[16px] h-[16px] overflow-hidden relative block">
                          <svg data-figma-node="I5602:73719;403:1201" viewBox="0 0 13.33 16" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[6.25%] w-[81.25%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M12.6667 2.66667L10.6 2.66667C10.4453 1.91428 10.0359 1.23823 9.44083 0.752479C8.84579 0.266727 8.10147 0.000969683 7.33333 8.88178e-16L6 0C5.23186 0.000969683 4.48755 0.266727 3.8925 0.752479C3.29745 1.23823 2.88806 1.91428 2.73333 2.66667L0.666667 2.66667C0.489856 2.66667 0.320286 2.7369 0.195262 2.86193C0.0702379 2.98695 5.92119e-16 3.15652 0 3.33333C2.96059e-16 3.51014 0.0702379 3.67971 0.195262 3.80474C0.320286 3.92976 0.489856 4 0.666667 4L1.33333 4L1.33333 12.6667C1.33439 13.5504 1.68592 14.3976 2.31081 15.0225C2.9357 15.6474 3.78294 15.9989 4.66667 16L8.66667 16C9.5504 15.9989 10.3976 15.6474 11.0225 15.0225C11.6474 14.3976 11.9989 13.5504 12 12.6667L12 4L12.6667 4C12.8435 4 13.013 3.92976 13.1381 3.80474C13.2631 3.67971 13.3333 3.51014 13.3333 3.33333C13.3333 3.15652 13.2631 2.98695 13.1381 2.86193C13.013 2.7369 12.8435 2.66667 12.6667 2.66667L12.6667 2.66667ZM6 1.33333L7.33333 1.33333C7.74685 1.33384 8.15008 1.46225 8.48774 1.70096C8.8254 1.93967 9.08094 2.27699 9.21933 2.66667L4.114 2.66667C4.25239 2.27699 4.50793 1.93967 4.84559 1.70096C5.18325 1.46225 5.58648 1.33384 6 1.33333L6 1.33333ZM10.6667 12.6667C10.6667 13.1971 10.456 13.7058 10.0809 14.0809C9.70581 14.456 9.1971 14.6667 8.66667 14.6667L4.66667 14.6667C4.13623 14.6667 3.62753 14.456 3.25245 14.0809C2.87738 13.7058 2.66667 13.1971 2.66667 12.6667L2.66667 4L10.6667 4L10.6667 12.6667Z" fill="#a21d35" /></svg>
                        </div>
                      </Button>
                    </div>
                  </div>
                </div>
                {description ? <p data-figma-node={index === 0 ? "5602:73720" : undefined} className="box-border self-stretch min-w-0 h-auto min-h-[32px] shrink-0 font-onest text-[12px] font-[400] leading-[16px] text-left text-color-34">{description}</p> : null}
                {when ? (
                  <div data-figma-node="5602:73721" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-between">
                    <p data-figma-node="5602:73722" className="box-border w-max max-w-[min(120px,100%)] h-auto min-h-[13px] font-onest text-[10px] font-[500] leading-[13px] text-left whitespace-nowrap text-color-30">{when}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div data-figma-node="5602:73751" className="box-border self-stretch min-w-0 h-[1px] shrink-0 bg-border" />
        <p data-figma-node="5602:73752" className="box-border self-stretch min-w-0 h-auto min-h-[14px] shrink-0 font-onest text-[11px] font-[500] leading-[14px] text-center text-color-30">Notes are visible to all team members</p>
      </div>
    </section>
  );
}
