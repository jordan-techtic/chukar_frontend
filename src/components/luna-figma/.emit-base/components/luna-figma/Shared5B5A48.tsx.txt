/**
 * Luna generated shared component
 * Figma componentId: repeat:5b5a48befd
 * Component: Shared5B5A48
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FiRrCalendar } from "./FiRrCalendar";
export function Shared5B5A48({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="5621:29033" className={`box-border w-[24px] h-[24px] flex flex-row items-center justify-center gap-2.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <FiRrCalendar data-figma-node="5621:29034" data-figma-component="5121:5917" className="box-border w-[16px] shrink-0 h-[16px] overflow-hidden" />
  </div>
  );
}
