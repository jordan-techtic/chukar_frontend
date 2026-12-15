/**
 * Luna generated shared component
 * Figma componentId: repeat:33db9b808a
 * Component: Button33DB9B
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FiRrDocument } from "./FiRrDocument";
export function Button33DB9B({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5602:71492;5273:20973" className={`box-border w-max max-w-[min(99px,100%)] h-auto rounded-[6px] flex flex-row items-center gap-1.5 border-[#e2d9d0] border-[1px] pt-[5px] pr-[11px] pb-[5px] pl-[11px] bg-surface ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <FiRrDocument data-figma-node="I5602:71492;5273:20974" data-figma-component="5121:8558" className="box-border w-[14px] shrink-0 h-[14px] overflow-hidden" />
    <p data-figma-node="I5602:71492;5273:20975" className="box-border w-max max-w-[min(55px,100%)] h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-text-primary">Content</p>
  </div>
  );
}
