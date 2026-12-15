/**
 * Luna generated shared component
 * Figma componentId: repeat:6c772cf0c6
 * Component: Shared6C772C
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { figmaFieldError, figmaFieldProps } from "./useFigmaScreenData";
import { Input } from "@/components/ui/input";
export function Shared6C772C({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  const titleError = figmaFieldError("title");
  return (
  <div data-figma-node="5449:19248" className={`box-border w-full min-w-0 h-auto flex flex-col items-start gap-1.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <label htmlFor="title" data-figma-node="5449:19249" className="box-border w-max max-w-[min(39px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">Title</label>
    <Input id="title" data-figma-node="5449:19250" name="title" data-figma-field="title" data-figma-field-origin="design_text" {...figmaFieldProps("title")} type="text" placeholder="e.g., Q4 Product Launch Campaign" aria-label="Title" aria-required="true" className="box-border self-stretch min-w-0 h-[44px] max-[519px]:h-auto max-[519px]:min-h-[44px] shrink-0 rounded-[8px] shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-[#e2d9d0] border-[1px] bg-surface pt-[10px] pr-[12px] pb-[10px] pl-[12px] text-color-27 placeholder:text-[#9ca3af] hover:bg-surface" />
    {titleError ? <p id="figma-field-error-title" className="font-onest text-[12px] font-[400] leading-[15px] text-[#a21d35]">{titleError}</p> : null}
  </div>
  );
}
