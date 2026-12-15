/**
 * Luna generated shared component
 * Figma componentId: repeat:0587fc2b39
 * Component: Button0587FC
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FiRrFilter } from "./FiRrFilter";
export function Button0587FC({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5645:33755;5621:25566" className={`box-border w-max max-w-[min(97px,100%)] h-auto rounded-[6px] flex flex-row items-center gap-1.5 pt-[6px] pr-[12px] pb-[6px] pl-[12px] bg-color-17 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <FiRrFilter data-figma-node="I5645:33755;5621:25623" data-figma-component="5121:8683" className="box-border w-[14px] shrink-0 h-[14px] overflow-hidden" />
    <p data-figma-node="I5645:33755;5621:25568" className="box-border w-max max-w-[min(53px,100%)] h-auto min-h-[15px] font-onest text-[12px] font-[700] leading-[15px] uppercase text-left whitespace-nowrap text-color-43">Filters</p>
  </div>
  );
}
