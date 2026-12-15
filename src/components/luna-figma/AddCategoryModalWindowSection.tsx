/**
 * Luna generated layout
 * Figma node: 5449:19239
 * Section: Modal Window
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import { closeCategoryModal, figmaFieldProps, isCategoryFormDirty, useFigmaScreenData } from "./useFigmaScreenData";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown2 } from "./ChevronDown2";
import { FiRrCrossSmall } from "./FiRrCrossSmall";
import { PenField } from "./PenField";
import { Shared3F624F } from "./Shared3F624F";
import { Shared6C772C } from "./Shared6C772C";
import { SharedAF735D } from "./SharedAF735D";

function requestClose(values: Record<string, string>) {
  if (isCategoryFormDirty(values) && !window.confirm("Discard unsaved category details?")) return;
  closeCategoryModal();
}

export function AddCategoryModalWindowSection() {
  const screenData = useFigmaScreenData();
  const busy = screenData.submitting;
  return (
    <section data-figma-node="5449:19239" className="relative box-border w-full min-w-0 min-h-[509px] pt-[24px] pr-[24px] pb-[24px] pl-[24px] rounded-[12px] flex flex-col items-start gap-6 bg-surface shadow-[0px_10px_20px_0px_rgba(0,0,0,0.141)]">
      <div data-figma-node="5449:19240" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-between">
        <div data-figma-node="5449:19241" className="box-border w-max max-w-[min(181px,100%)] h-auto relative flex flex-row items-center gap-2">
          <PenField data-figma-node="5449:19242" data-figma-component="5111:7679" className="box-border w-[24px] shrink-0 h-[24px] overflow-hidden" />
          <h1 id="create-category-title" data-figma-node="5449:19243" className="box-border w-max max-w-[min(149px,100%)] h-auto min-h-[23px] font-onest text-[18px] font-[700] leading-[23px] text-left whitespace-nowrap text-text-primary">Create Category</h1>
        </div>
        <div data-figma-node="5449:19244" className="box-border w-max max-w-[min(36px,100%)] h-auto relative flex flex-row items-center gap-3">
          <Button data-figma-node="5449:19245" type="button" aria-label="Close" onClick={(e) => { e.preventDefault(); requestClose(screenData.values); }} className="p-0 box-border w-max max-w-[min(36px,100%)] h-auto rounded-[6px] relative flex flex-row items-start pt-[4px] pr-[4px] pb-[4px] pl-[4px] bg-background cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 justify-start hover:bg-background shadow-none">
            <FiRrCrossSmall data-figma-node="5449:19246" data-figma-component="5121:8491" className="box-border w-[24px] shrink-0 h-[24px] overflow-hidden" />
          </Button>
        </div>
      </div>
      <form id="add-category-form" data-figma-node="5449:19247" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-4" aria-busy={busy || undefined} onSubmit={(e) => { e.preventDefault(); void screenData.submit().then((ok) => { if (ok) closeCategoryModal(); }); }}>
        <div className="relative w-full min-w-0">
          <Shared6C772C data-figma-node="5449:19248" className="box-border self-stretch min-w-0 h-auto shrink-0" />
          {busy ? <Skeleton className="pointer-events-none absolute inset-0 rounded-[8px]" aria-hidden /> : null}
        </div>
        <div data-figma-node="5908:36968" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-1.5">
          <label htmlFor="icon" data-figma-node="5908:36969" className="box-border w-max max-w-[min(37px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">Icon</label>
          <div className="relative w-full min-w-0">
            <div className="box-border self-stretch min-w-0 shrink-0 rounded-[8px] relative border-[#e2d9d0] border-[1px] bg-surface h-[44px]"><select id="icon" data-figma-node="5908:36970" name="icon" data-figma-field="icon" data-figma-field-origin="design_text" {...figmaFieldProps("icon")} aria-label="Selected icon:" className="absolute inset-0 h-full w-full appearance-none bg-transparent shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer text-text-primary font-onest text-[14px] font-[600] leading-[18px] text-left whitespace-nowrap pt-[10px] pr-[12px] pb-[10px] pl-[12px]"><option value="">Selected icon:</option>{/* LUNA-UNRESOLVED: no list endpoint matched for this select's options; wire one in useFigmaScreenData.ts or add static <option>s. */}</select><div className="pointer-events-none absolute inset-0"><SharedAF735D data-figma-node="5908:36971" className="box-border w-max max-w-[min(125px,100%)] h-auto absolute left-[12px] top-[13px]" /><ChevronDown2 data-figma-node="5908:36976" data-figma-component="5111:6287" className="box-border w-[24px] h-[24px] absolute left-[436px] top-[10px] overflow-hidden" /></div></div>
            {busy ? <Skeleton className="pointer-events-none absolute inset-0 rounded-[8px]" aria-hidden /> : null}
          </div>
        </div>
        <div className="relative w-full min-w-0">
          <Shared3F624F data-figma-node="5449:19253" className="box-border self-stretch min-w-0 h-auto shrink-0" />
          {busy ? <Skeleton className="pointer-events-none absolute inset-0 rounded-[8px]" aria-hidden /> : null}
        </div>
      </form>
      <div data-figma-node="5449:19298" className="box-border self-stretch min-w-0 h-[1px] shrink-0 bg-border" />
      <div data-figma-node="5449:19299" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-start justify-end gap-3">
        <Button data-figma-node="5449:19300" type="button" onClick={(e) => { e.preventDefault(); requestClose(screenData.values); }} className="p-0 box-border w-max h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[10px] pr-[16px] pb-[10px] pl-[16px] inline-flex items-center justify-start whitespace-nowrap bg-transparent hover:bg-[#ffffff] hover:text-[#0b0b0b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 shadow-none"><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-color-11">Cancel</span></Button>
        <Button data-figma-node="5449:19302" type="submit" form="add-category-form" disabled={busy} aria-busy={busy || undefined} onClick={(e) => { e.preventDefault(); void screenData.submit().then((ok) => { if (ok) closeCategoryModal(); }); }} className="p-0 box-border w-max h-auto rounded-[6px] min-w-[153px] pt-[10px] pr-[20px] pb-[10px] pl-[20px] inline-flex items-center justify-start whitespace-nowrap bg-primary hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 hover:bg-primary shadow-none"><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-surface">Create Category</span>{busy ? <span className="sr-only">Creating</span> : null}</Button>
      </div>
    </section>
  );
}
