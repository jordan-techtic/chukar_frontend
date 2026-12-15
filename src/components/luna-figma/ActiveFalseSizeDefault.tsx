/**
 * Luna generated shared component
 * Figma componentId: 5111:12395
 * Component: ActiveFalseSizeDefault
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
export function ActiveFalseSizeDefault({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="5621:28882" data-figma-component="5111:12395" className={`box-border w-max max-w-[min(32px,100%)] h-auto rounded-[20px] flex flex-row items-center gap-0.5 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} style={{backgroundColor: "rgba(0, 0, 0, 0.25)"}} {...rest}>
    <div data-figma-node="I5621:28882;315:8184" className="box-border w-[28px] shrink-0 h-[16px] overflow-hidden relative flex flex-row items-center gap-0.5 pt-[2px] pr-[2px] pb-[2px] pl-[2px]">
      <div data-figma-node="I5621:28882;315:8185" className="box-border w-[12px] shrink-0 h-[12px] rounded-[16px] shadow-[0px_2px_4px_0px_rgba(0,35,11,0.2)] relative block">
        <div data-figma-node="I5621:28882;315:8186" className="box-border h-[12px] absolute left-[0px] rounded-[16px] right-[0px] w-auto top-[calc(50%+0px)] -translate-y-1/2 block bg-surface"></div>
      </div>
    </div>
  </div>
  );
}
