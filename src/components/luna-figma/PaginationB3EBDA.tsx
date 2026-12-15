/**
 * Luna generated shared component
 * Figma componentId: repeat:b3ebda4392
 * Component: PaginationB3EBDA
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FigmaPageList, FigmaPageNumber, FigmaPageStep, FigmaPaginationSummary } from "./FigmaPagination";
export function PaginationB3EBDA({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="5359:17591" data-figma-pagination="true" className={`box-border w-full min-w-0 h-auto flex flex-row items-center justify-between ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <p data-figma-node="5359:17592" className="box-border w-max max-w-[min(149px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[400] leading-[17px] text-left whitespace-nowrap text-text-secondary"><FigmaPaginationSummary>{"Showing 1-6 of 18 users"}</FigmaPaginationSummary></p>
    <div data-figma-node="5359:17593" data-figma-pagination="true" className="box-border w-max max-w-[min(177px,100%)] h-auto relative flex flex-row items-start gap-1.5">
      <FigmaPageStep direction="prev">
      <div data-figma-node="5359:17594" className="box-border w-max max-w-[min(51px,100%)] h-auto rounded-[6px] relative flex flex-row items-start border-[#e2d9d0] border-[1px] pt-[5px] pr-[9px] pb-[5px] pl-[9px] bg-surface">
        <p data-figma-node="5359:17595" className="box-border w-max max-w-[min(31px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] text-left whitespace-nowrap text-text-primary">Prev</p>
      </div>
      </FigmaPageStep>
      <FigmaPageList
        active={
      <div data-figma-node="5359:17596" className="box-border w-max max-w-[min(33px,100%)] h-auto rounded-[6px] relative flex flex-row items-start pt-[6px] pr-[12px] pb-[6px] pl-[12px] bg-primary">
        <p data-figma-node="5359:17597" className="box-border w-max max-w-[min(9px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] text-left whitespace-nowrap text-surface"><FigmaPageNumber>1</FigmaPageNumber></p>
      </div>
        }
        inactive={
      <div data-figma-node="5359:17598" className="box-border w-max max-w-[min(35px,100%)] h-auto rounded-[6px] relative flex flex-row items-start border-[#e2d9d0] border-[1px] pt-[5px] pr-[11px] pb-[5px] pl-[11px] bg-surface">
        <p data-figma-node="5359:17599" className="box-border w-max max-w-[min(11px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] text-left whitespace-nowrap text-text-primary"><FigmaPageNumber>2</FigmaPageNumber></p>
      </div>
        }
      />
      <FigmaPageStep direction="next">
      <div data-figma-node="5359:17600" className="box-border w-max max-w-[min(52px,100%)] h-auto rounded-[6px] relative flex flex-row items-start border-[#e2d9d0] border-[1px] pt-[5px] pr-[9px] pb-[5px] pl-[9px] bg-surface">
        <p data-figma-node="5359:17601" className="box-border w-max max-w-[min(32px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] text-left whitespace-nowrap text-text-primary">Next</p>
      </div>
      </FigmaPageStep>
    </div>
  </div>
  );
}
