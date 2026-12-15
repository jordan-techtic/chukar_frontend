/**
 * Luna generated layout
 * Figma node: 5449:18601
 * Section: Modal Window
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import { figmaFieldProps, closeFigmaDialog } from "./useFigmaScreenData";
import { Button } from "@/components/ui/button";
import { ChevronDown2 } from "./ChevronDown2";
import { FiRrCrossSmall } from "./FiRrCrossSmall";
import { PenField } from "./PenField";
import { Shared3F624F } from "./Shared3F624F";
import { Shared6C772C } from "./Shared6C772C";
import { SharedAF735D } from "./SharedAF735D";
export function CreateActivityTypeModalWindowSection() {
  return (
    <section data-figma-node="5449:18601" id="content" className="relative box-border w-full min-w-0 min-h-[700px] pt-[24px] pr-[24px] pb-[24px] pl-[24px] rounded-[12px] flex flex-col items-start gap-6 bg-surface shadow-[0px_10px_20px_0px_rgba(0,0,0,0.141)]">
      <div data-figma-node="5449:18602" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-between">
        <div data-figma-node="5449:18603" className="box-border w-max max-w-[min(216px,100%)] h-auto relative flex flex-row items-center gap-2">
          <PenField data-figma-node="5449:18604" data-figma-component="5111:7679" className="box-border w-[24px] shrink-0 h-[24px] overflow-hidden" />
          <h1 data-figma-node="5449:18605" className="box-border w-max max-w-[min(184px,100%)] h-auto min-h-[23px] font-onest text-[18px] font-[700] leading-[23px] text-left min-[520px]:whitespace-nowrap text-text-primary">Create Activity Type</h1>
        </div>
        <Button data-figma-node="5449:18606" type="button" onClick={(e) => { e.preventDefault(); closeFigmaDialog(); }} className="p-0 box-border w-max max-w-[min(36px,100%)] h-auto relative flex flex-row items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 justify-start bg-transparent hover:bg-transparent rounded-none shadow-none">
          <div data-figma-node="5449:18609" className="box-border w-max max-w-[min(36px,100%)] h-auto rounded-[6px] relative flex flex-row items-start pt-[4px] pr-[4px] pb-[4px] pl-[4px] bg-background">
            <FiRrCrossSmall data-figma-node="5449:18610" data-figma-component="5121:8491" className="box-border w-[24px] shrink-0 h-[24px] overflow-hidden" />
          </div>
        </Button>
      </div>
      <div data-figma-node="5449:18611" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-4">
        <Shared6C772C data-figma-node="5449:18612" className="box-border self-stretch min-w-0 h-auto shrink-0" />
        <div data-figma-node="5725:105925" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-start gap-4">
          <div data-figma-node="5725:105915" className="box-border flex-1 min-w-0 h-auto relative flex flex-col items-start gap-1.5">
            <p data-figma-node="5725:105916" className="box-border w-max max-w-[min(37px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">Icon</p>
            <div className="box-border self-stretch min-w-0 shrink-0 rounded-[8px] relative border-[#e2d9d0] border-[1px] bg-surface h-[44px]"><select data-figma-node="5725:105917" name="icon" data-figma-field="icon" data-figma-field-origin="design_text" {...figmaFieldProps("icon")} aria-label="Selected icon:" className="absolute inset-0 h-full w-full appearance-none bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-text-primary font-onest text-[14px] font-[600] leading-[18px] text-left whitespace-nowrap pt-[10px] pr-[12px] pb-[10px] pl-[12px]"><option value="">Selected icon:</option>{/* LUNA-UNRESOLVED: no list endpoint matched for this select's options; wire one in useFigmaScreenData.ts or add static <option>s. */}</select><div className="pointer-events-none absolute inset-0"><SharedAF735D data-figma-node="5765:117014" className="box-border w-max max-w-[min(125px,100%)] h-auto absolute left-[12px] top-[13px]" /><ChevronDown2 data-figma-node="5725:105921" data-figma-component="5111:6287" className="box-border w-[24px] h-[24px] absolute left-[192px] top-[10px] overflow-hidden" /></div></div>
          </div>
          <div data-figma-node="5549:56811" className="box-border flex-1 min-w-0 h-auto relative flex flex-col items-start gap-1.5">
            <p data-figma-node="5549:56812" className="box-border w-max max-w-[min(73px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">Category</p>
            <div className="box-border self-stretch min-w-0 shrink-0 rounded-[8px] relative border-[#e2d9d0] border-[1px] bg-surface h-[44px]"><select data-figma-node="5549:56813" name="category" data-figma-field="category" data-figma-field-origin="design_text" {...figmaFieldProps("category")} aria-label="Promotion" className="absolute inset-0 h-full w-full appearance-none bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-text-primary font-onest text-[14px] font-[600] leading-[18px] text-left whitespace-nowrap pt-[10px] pr-[12px] pb-[10px] pl-[12px]"><option value="">Promotion</option>{/* LUNA-UNRESOLVED: no list endpoint matched for this select's options; wire one in useFigmaScreenData.ts or add static <option>s. */}</select><div className="pointer-events-none absolute inset-0"><div data-figma-node="5549:56814" className="box-border w-max max-w-[min(73px,100%)] h-auto absolute left-[12px] top-[13px] flex flex-row items-center gap-2"></div><ChevronDown2 data-figma-node="5549:56817" data-figma-component="5111:6287" className="box-border w-[24px] h-[24px] absolute left-[192px] top-[10px] overflow-hidden" /></div></div>
          </div>
        </div>
        <Shared3F624F data-figma-node="5449:18646" className="box-border self-stretch min-w-0 h-auto shrink-0" />
        <div data-figma-node="5449:18975" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-1.5">
          <p data-figma-node="5449:18976" className="box-border w-max max-w-[min(89px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">COLOR CODE</p>
          <input data-figma-node="5449:19085" name="color" data-figma-field="color" data-figma-field-origin="design_text" {...figmaFieldProps("color")} type="color" defaultValue="#faf5f3" className="box-border self-stretch min-w-0 h-auto shrink-0 rounded-[12px] appearance-none border-0 p-0 bg-transparent cursor-pointer" />
        </div>
      </div>
      <div data-figma-node="5449:18664" className="box-border self-stretch min-w-0 h-[1px] shrink-0 bg-border" />
      <div data-figma-node="5449:18665" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-start justify-end gap-3">
        <Button data-figma-node="5449:18666" type="button" onClick={(e) => { e.preventDefault(); closeFigmaDialog(); }} className="p-0 box-border w-max h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[10px] pr-[16px] pb-[10px] pl-[16px] inline-flex items-center justify-start whitespace-nowrap bg-transparent hover:bg-[#ffffff] hover:text-[#0b0b0b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 shadow-none"><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-color-11">Cancel</span></Button>
        <Button data-figma-node="5449:18668" type="button" onClick={(e) => { e.preventDefault(); closeFigmaDialog(); }} className="p-0 box-border w-max h-auto rounded-[6px] min-w-[180px] pt-[10px] pr-[20px] pb-[10px] pl-[20px] inline-flex items-center justify-start whitespace-nowrap bg-primary hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 hover:bg-primary shadow-none"><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-surface">Create Activity Type</span></Button>
      </div>
    </section>
  );
}
