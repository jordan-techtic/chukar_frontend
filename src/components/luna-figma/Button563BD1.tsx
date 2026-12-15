/**
 * Luna generated shared component
 * Figma componentId: repeat:563bd1e754
 * Component: Button563BD1
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FiRrMegaphone } from "./FiRrMegaphone";
export function Button563BD1({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5602:71492;5273:20970" className={`box-border w-max max-w-[min(118px,100%)] h-auto rounded-[6px] flex flex-row items-center gap-1.5 border-[#e2d9d0] border-[1px] pt-[5px] pr-[11px] pb-[5px] pl-[11px] bg-surface ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <FiRrMegaphone data-figma-node="I5602:71492;5273:20971" data-figma-component="5121:9035" className="box-border w-[14px] shrink-0 h-[14px] overflow-hidden" />
    <p data-figma-node="I5602:71492;5273:20972" className="box-border w-max max-w-[min(74px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Promotions</p>
  </div>
  );
}
