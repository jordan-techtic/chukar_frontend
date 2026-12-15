/**
 * Luna generated shared component
 * Figma componentId: repeat:3f624f6a94
 * Component: Shared3F624F
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { figmaFieldError, figmaFieldProps } from "./useFigmaScreenData";
export function Shared3F624F({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  const descriptionError = figmaFieldError("description");
  return (
  <div data-figma-node="5449:19253" className={`box-border w-full min-w-0 h-auto flex flex-col items-start gap-1.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <label htmlFor="description" data-figma-node="5449:19254" className="box-border w-max max-w-[min(91px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">Description</label>
    <textarea id="description" data-figma-node="5449:19260" name="description" data-figma-field="description" data-figma-field-origin="design_text" {...figmaFieldProps("description")} placeholder="Describe key objectives, milestones and channels..." aria-label="Description" className="box-border self-stretch min-w-0 h-[136px] max-[519px]:h-auto max-[519px]:min-h-[136px] shrink-0 rounded-[8px] relative border-[#e2d9d0] border-[1px] pt-[10px] pr-[20px] pb-[10px] pl-[20px] bg-surface font-onest text-[14px] font-[400] leading-[18px] text-left text-color-27 placeholder:text-[#9ca3af] shadow-none ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary resize-none" />
    {descriptionError ? <p id="figma-field-error-description" className="font-onest text-[12px] font-[400] leading-[15px] text-[#a21d35]">{descriptionError}</p> : null}
  </div>
  );
}
