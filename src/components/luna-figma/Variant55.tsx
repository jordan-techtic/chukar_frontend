/**
 * Luna generated shared component
 * Figma componentId: 5602:69045
 * Component: Variant55
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { openFigmaDialog } from "./useFigmaScreenData";
import { Button } from "@/components/ui/button";
import { FiRrELearning } from "./FiRrELearning";
export function Variant55({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5645:69886;5602:67312;5602:69270" data-figma-component="5602:69045" className={`box-border w-full min-w-0 h-auto rounded-[6px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)] flex flex-row items-start gap-1 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <Button data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69046" type="button" data-figma-action="act_8dfb23821c94" data-figma-overlay-opens="5279:24732" onClick={(e) => { e.preventDefault(); openFigmaDialog("act_8dfb23821c94"); }} className="p-0 box-border flex-1 min-w-0 h-auto rounded-[8px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)] relative flex flex-row items-start border-[#0083ba] border-[1px] pt-[7px] pr-[7px] pb-[7px] pl-[7px] bg-color-46 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 justify-start hover:bg-color-46">
      <div data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69047" className="box-border flex-1 min-w-0 h-auto relative flex flex-col items-start gap-1">
        <div data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69048" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center gap-1.5">
          <div data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69049" className="box-border w-[14px] shrink-0 h-[14px] relative flex flex-row items-center gap-1">
            <FiRrELearning data-figma-node="I5645:69886;5602:67312;5602:69270;5725:46976" data-figma-component="5121:8577" className="box-border w-[14px] shrink-0 h-[14px] overflow-hidden" />
          </div>
          <p data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69056" className="box-border flex-1 min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[600] leading-[15px] text-left truncate text-text-primary">Great Prosser Balloon Rally</p>
          <div data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69052" className="box-border w-[14px] shrink-0 h-[14px] rotate-[90deg] origin-center relative flex flex-row items-center justify-center gap-0.5">
            <svg data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69053" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#231f20" /></svg>
            <svg data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69054" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#231f20" /></svg>
            <svg data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69055" viewBox="0 0 3 3" preserveAspectRatio="none" aria-hidden="true" className="box-border w-[3px]! shrink-0 h-[3px]! pointer-events-none overflow-visible"><path d="M3 1.5C3 2.32843 2.32843 3 1.5 3C0.671573 3 0 2.32843 0 1.5C0 0.671573 0.671573 0 1.5 0C2.32843 0 3 0.671573 3 1.5Z" fill="#231f20" /></svg>
          </div>
        </div>
        <div data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69057" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-center gap-1">
          <div data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69059" className="box-border flex-1 min-w-0 h-auto rounded-[100px] relative flex flex-row items-center justify-center gap-2.5 pt-[2px] pr-[6px] pb-[2px] pl-[6px] bg-surface">
            <p data-figma-node="I5645:69886;5602:67312;5602:69270;5602:69060" className="box-border flex-1 min-w-0 h-auto min-h-[13px] font-onest text-[10px] font-[500] leading-[13px] text-center truncate text-color-14">C4-M9-Y26</p>
          </div>
        </div>
      </div>
    </Button>
  </div>
  );
}
