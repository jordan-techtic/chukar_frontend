/**
 * Luna generated shared component
 * Figma componentId: repeat:05310c44da
 * Component: StatusColumn05310C
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { ActiveFalseSizeDefault } from "./ActiveFalseSizeDefault";
export function StatusColumn05310C({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="5359:17207" className={`box-border w-[100px] h-auto flex flex-row items-center ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <ActiveFalseSizeDefault data-figma-node="5359:17208" data-figma-component="5111:12395" className="box-border w-max max-w-[min(32px,100%)] h-auto rounded-[20px]" style={{backgroundColor: "rgba(0, 0, 0, 0.25)"}} />
  </div>
  );
}
