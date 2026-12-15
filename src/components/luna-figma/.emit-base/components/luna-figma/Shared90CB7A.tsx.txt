/**
 * Luna generated shared component
 * Figma componentId: repeat:90cb7a45bb
 * Component: Shared90CB7A
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
export function Shared90CB7A({ className = "", text = "4", ...rest }: { className?: string; text?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5602:71583;5602:61811" className={`box-border w-full min-w-0 h-[20px] max-[1439px]:h-auto max-[1439px]:min-h-[20px] flex flex-row items-center justify-between gap-5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <div data-figma-node="I5602:71583;5725:79515" className="box-border w-max max-w-[min(13px,100%)] h-auto relative flex flex-row items-center gap-2.5">
      <p data-figma-node="I5602:71583;5602:61812" className="box-border w-max h-auto min-h-[17px] font-onest text-[13px] font-[600] leading-[17px] text-left whitespace-nowrap text-color-23">{text}</p>
    </div>
    <div data-figma-node="I5602:71583;5725:77344" className="box-border w-[46px] shrink-0 h-auto relative flex flex-row items-center justify-end gap-2.5"></div>
  </div>
  );
}
