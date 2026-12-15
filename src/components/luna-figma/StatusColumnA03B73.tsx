/**
 * Luna generated shared component
 * Figma componentId: repeat:a03b730882
 * Component: StatusColumnA03B73
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { ActiveTrueSizeDefault } from "./ActiveTrueSizeDefault";
export function StatusColumnA03B73({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="5359:17173" className={`box-border w-[100px] h-auto flex flex-row items-center ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <ActiveTrueSizeDefault data-figma-node="5359:17174" data-figma-component="5111:12391" className="box-border w-max max-w-[min(32px,100%)] h-auto rounded-[20px] bg-primary" />
  </div>
  );
}
