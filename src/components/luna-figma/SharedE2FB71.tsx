/**
 * Luna generated shared component
 * Figma componentId: repeat:e2fb71ffb5
 * Component: SharedE2FB71
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { Default } from "./Default";
export function SharedE2FB71({ className = "", text = "28", ...rest }: { className?: string; text?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5602:71643;5725:79515" className={`box-border w-max max-w-[min(90px,100%)] h-auto flex flex-row items-center gap-2.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <p data-figma-node="I5602:71643;5602:61812" className="box-border w-max h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-color-23">{text}</p>
    <Default data-figma-node="I5602:71643;5725:71418" data-figma-component="5725:71390" className="box-border w-max max-w-[min(64px,100%)] h-[20px] max-[1439px]:h-auto max-[1439px]:min-h-[20px] rounded-[4px] pr-[6px] pl-[6px] bg-color-60" />
  </div>
  );
}
