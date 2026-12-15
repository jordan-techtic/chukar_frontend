/**
 * Luna generated shared component
 * Figma componentId: repeat:75afbeca80
 * Component: Shared75AFBE
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
export function Shared75AFBE({ className = "", label = "Promotion", description = "Offers and Campaigns", ...rest }: { className?: string; label?: string; description?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5217:17063;5217:16104" className={`box-border w-full min-w-0 h-auto flex flex-col items-center justify-center gap-2.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <div data-figma-node="I5217:17063;5217:16085" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-center justify-center gap-1">
      <p data-figma-node="I5217:17063;5217:16086" className="box-border self-stretch min-w-0 h-auto min-h-[20px] shrink-0 font-onest text-[16px] font-[700] leading-[20px] text-center text-text-primary">{label}</p>
      <p data-figma-node="I5217:17063;5217:16087" className="box-border self-stretch min-w-0 h-auto min-h-[17px] shrink-0 font-onest text-[13px] font-[500] leading-[17px] text-center text-color-24">{description}</p>
    </div>
  </div>
  );
}
