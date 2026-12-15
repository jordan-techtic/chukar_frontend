/**
 * Luna generated shared component
 * Figma componentId: repeat:aaf9cda8e5
 * Component: SharedAAF9CD
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { Default9 } from "./Default9";
export function SharedAAF9CD({ className = "", value = "3", ...rest }: { className?: string; value?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5645:45615;5602:64575;5725:102095" className={`box-border w-max max-w-[min(42px,100%)] h-auto flex flex-row items-center gap-1.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <p data-figma-node="I5645:45615;5602:64575;5725:102096" className="box-border w-[16px] shrink-0 h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-color-23">{value}</p>
    <Default9 data-figma-node="I5645:45615;5602:64575;5725:102097" data-figma-component="5725:71390" className="box-border w-[16px] shrink-0 h-[16px] max-[1439px]:h-auto max-[1439px]:min-h-[16px] rounded-[4px] pr-[6px] pl-[6px] bg-color-60" />
  </div>
  );
}
