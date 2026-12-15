/**
 * Luna generated shared component
 * Figma componentId: repeat:6186892e70
 * Component: Shared618689
 * Ownership: Figma-owned layout
 * luna-spec-codegen: owned-layout
 */
import { FigmaVariant5602_68973_7ce2eeae } from "./FigmaVariant5602_68973_7ce2eeae";
import { FigmaVariantSwitch } from "./FigmaVariantSwitch";
import { Variant413 } from "./Variant413";
import { Variant416 } from "./Variant416";
export function Shared618689({ className = "", ...rest }: { className?: string; [key: string]: unknown }) {
  return (
  <div data-figma-node="I5645:45615;5602:68182;5602:61816" className={`box-border w-full min-w-0 h-[130px] max-[1439px]:h-auto max-[1439px]:min-h-[130px] overflow-y-auto overflow-x-hidden flex flex-col items-start gap-1 ${/\b(?:absolute|fixed|sticky)\b/.test(className) ? "" : "relative"} ${className}`} {...rest}>
    <FigmaVariantSwitch base="5602:68955" dismissible={["5602:68973"]} variants={{
        "5602:68973": <FigmaVariant5602_68973_7ce2eeae />,
      }}>
    <Variant416 data-figma-node="I5645:45615;5602:68182;5602:69270" data-figma-component="5602:68955" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[6px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)]" />
    </FigmaVariantSwitch>
    <FigmaVariantSwitch base="5602:68955" dismissible={["5602:68973"]} variants={{
        "5602:68973": <FigmaVariant5602_68973_7ce2eeae />,
      }}>
    <Variant413 data-figma-node="I5645:45615;5602:68182;5725:47922" data-figma-component="5602:68955" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[6px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)]" />
    </FigmaVariantSwitch>
    <FigmaVariantSwitch base="5602:68955" dismissible={["5602:68973"]} variants={{
        "5602:68973": <FigmaVariant5602_68973_7ce2eeae />,
      }}>
    <Variant413 data-figma-node="I5645:45615;5602:68182;5725:52065" data-figma-component="5602:68955" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[6px] shadow-[0px_2px_4px_0px_rgba(0,0,0,0.039)]" />
    </FigmaVariantSwitch>
  </div>
  );
}
