/**
 * Luna generated shared component
 * Figma componentId: repeat:ed1dc07708
 * Component: SharedED1DC0
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { Default3 } from "./Default3";
export function SharedED1DC0({ className = "", text = "20", ...rest }: { className?: string; text?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5602:71627;5725:79515" className={`box-border w-max max-w-[min(50px,100%)] h-auto flex flex-row items-center gap-2.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <p data-figma-node="I5602:71627;5602:61812" className="box-border w-max h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-color-23">{text}</p>
    <Default3 data-figma-node="I5602:71627;5725:71418" data-figma-component="5725:71390" className="box-border w-max max-w-[min(24px,100%)] h-[20px] rounded-[4px] pr-[6px] pl-[6px] bg-color-60" />
  </div>
  );
}
