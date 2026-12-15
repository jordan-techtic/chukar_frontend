/**
 * Luna generated shared component
 * Figma componentId: repeat:00ff0c0704
 * Component: Button00FF0C
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FiRrCrossSmall2 } from "./FiRrCrossSmall2";
export function Button00FF0C({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5602:71492;5273:20980" className={`box-border w-max max-w-[min(82px,100%)] h-[29px] max-[1439px]:h-auto max-[1439px]:min-h-[29px] rounded-[6px] flex flex-row items-center gap-1 border-[#e2d9d0] border-[1px] pt-[5px] pr-[9px] pb-[5px] pl-[9px] bg-border ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <FiRrCrossSmall2 data-figma-node="I5602:71492;5503:25916" data-figma-component="5121:8491" className="box-border w-[14px] shrink-0 h-[14px] overflow-hidden" />
    <p data-figma-node="I5602:71492;5273:20982" className="box-border w-max max-w-[min(44px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-text-primary">Clear</p>
  </div>
  );
}
