/**
 * Luna generated layout
 * Figma node: 5217:17047
 * Section: Modal Window
 * Ownership: Figma-owned layout
 * Behavior: useFigmaScreenData / figmaFieldContract
 * luna-spec-codegen: owned-layout
 */
import {
  closeActivityModal,
  figmaActionProps,
  figmaFieldError,
  figmaFieldProps,
  isActivityFormDirty,
  useFigmaScreenData,
  usePublishedItems,
} from "./useFigmaScreenData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { FiRrCrossSmall } from "./FiRrCrossSmall";
import { PenField } from "./PenField";
import { Shared75AFBE } from "./Shared75AFBE";
import { Shared3F624F } from "./Shared3F624F";

const ACTIVITY_TYPES = [
  "Offers and Campaigns",
  "Stories and Sends",
  "Seasonal Priorities",
] as const;

function requestClose(values: Record<string, string>) {
  if (isActivityFormDirty(values) && !window.confirm("Discard unsaved activity details?")) return;
  closeActivityModal();
}

export function CreateActivityPopupModalWindowSection() {
  const screenData = useFigmaScreenData();
  const busy = screenData.submitting;
  const selectedType = screenData.values["activity-type"] ?? "";
  const nameError = figmaFieldError("activity-name");
  const typeError = figmaFieldError("activity-type");
  const { items, loaded, error } = usePublishedItems("GET", "/api/v1/marketing-team-member/activities");
  return (
    <section data-figma-node="5217:17047" id="contact" className="relative box-border w-full min-w-0 min-h-[410px] pt-[24px] pr-[24px] pb-[24px] pl-[24px] rounded-[12px] flex flex-col items-start gap-6 bg-surface shadow-[0px_10px_20px_0px_rgba(0,0,0,0.141)]">
      <div data-figma-node="5217:17048" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-center justify-between">
        <div data-figma-node="5217:17049" className="box-border w-max max-w-[min(167px,100%)] h-auto relative flex flex-row items-center gap-2">
          <PenField data-figma-node="5217:17050" data-figma-component="5111:7679" className="box-border w-[24px] shrink-0 h-[24px] overflow-hidden" />
          <h1 id="create-activity-title" data-figma-node="5217:17051" className="box-border w-max max-w-[min(135px,100%)] h-auto min-h-[23px] font-onest text-[18px] font-[700] leading-[23px] text-left whitespace-nowrap text-text-primary">Create Activity</h1>
        </div>
        <div data-figma-node="5217:17052" className="box-border w-max max-w-[min(124px,100%)] h-auto relative flex flex-row items-center gap-3">
          <div data-figma-node="5217:17053" className="box-border w-max max-w-[min(80px,100%)] h-auto rounded-[100px] relative flex flex-row items-start pt-[4px] pr-[10px] pb-[4px] pl-[10px] bg-color-28">
            <p data-figma-node="5217:17054" className="box-border w-max max-w-[min(60px,100%)] h-auto min-h-[14px] font-onest text-[11px] font-[700] leading-[14px] text-left whitespace-nowrap text-primary">Step 1 of 2</p>
          </div>
          <Button data-figma-node="5217:17109" type="button" aria-label="Close" onClick={(e) => { e.preventDefault(); requestClose(screenData.values); }} className="p-0 box-border w-max max-w-[min(36px,100%)] h-auto rounded-[6px] relative flex flex-row items-start pt-[4px] pr-[4px] pb-[4px] pl-[4px] bg-background cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 justify-start hover:bg-background shadow-none">
            <FiRrCrossSmall data-figma-node="5217:17110" data-figma-component="5121:8491" className="box-border w-[24px] shrink-0 h-[24px] overflow-hidden" />
          </Button>
        </div>
      </div>
      <div data-figma-node="5217:17058" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-1.5">
        <p data-figma-node="5217:17059" className="box-border w-max max-w-[min(218px,100%)] h-auto min-h-[19px] shrink-0 font-onest text-[15px] font-[700] leading-[19px] tracking-[0.6px] uppercase text-left min-[683px]:whitespace-nowrap text-color-11">Activity Type Selection</p>
        <p data-figma-node="5217:17060" className="box-border self-stretch min-w-0 h-auto min-h-[18px] shrink-0 font-onest text-[14px] font-[500] leading-[18px] text-left text-color-24">What type of activity would you like to create? Select an option below to proceed.</p>
      </div>
      <div data-figma-node="5217:17061" className="box-border self-stretch min-w-0 h-auto shrink-0 overflow-x-auto relative flex flex-col items-start gap-3">
        <div data-figma-node="5217:17062" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-start gap-3">
          <Button data-figma-node="5217:17063" data-figma-component="5217:16132" type="button" data-figma-action="act_9a5165463dd2" aria-pressed={selectedType === ACTIVITY_TYPES[0]} disabled={busy} onClick={(e) => { e.preventDefault(); screenData.setField("activity-type", ACTIVITY_TYPES[0]); }} className="p-0 box-border flex-1 min-w-[184px] h-[153px] max-[682px]:h-auto max-[682px]:min-h-[153px] rounded-[8px] relative flex flex-col items-center justify-center gap-3 border-[#e2d9d0] border-[1px] pt-[15px] pr-[15px] pb-[15px] pl-[15px] bg-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 hover:bg-surface shadow-none">
            <div data-figma-node="I5217:17063;5217:16128" data-figma-component="5217:16105" className="box-border w-[50px] h-[50px] shrink-0 rounded-[100px] relative flex flex-row items-center justify-center gap-1.5 border-[#e2d9d0] border-[1px] pt-[5px] pr-[11px] pb-[5px] pl-[11px] bg-color-9">
              <div data-figma-node="I5217:17063;5217:16128;5217:16090" data-figma-component="5121:9035" className="box-border w-[20px] shrink-0 h-[20px] overflow-hidden relative block">
                <svg data-figma-node="I5217:17063;5217:16128;5217:16090;403:751" viewBox="0 0 20 20" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[0%] w-[100%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M14.1667 2.31296e-17C13.9457 1.61908e-16 13.7337 0.0877974 13.5774 0.244078C13.4211 0.400358 13.3333 0.61232 13.3333 0.833333C13.3333 3.29083 11.1808 4.16667 9.16667 4.16667L3.33333 4.16667C2.44928 4.16667 1.60143 4.51786 0.976311 5.14298C0.35119 5.7681 9.02056e-16 6.61594 0 7.5L6.4763e-16 9.16667C0.00182014 9.66561 0.116218 10.1577 0.334669 10.6063C0.553119 11.0549 0.86999 11.4484 1.26167 11.7575L4.23833 18.4008C4.45003 18.8767 4.79515 19.2811 5.23189 19.5649C5.66864 19.8487 6.1783 19.9998 6.69917 20C7.11359 19.9997 7.52137 19.8958 7.88539 19.6977C8.2494 19.4996 8.5581 19.2137 8.78337 18.8658C9.00865 18.518 9.14335 18.1193 9.17522 17.7061C9.20708 17.2929 9.13511 16.8783 8.96583 16.5L7.1325 12.5L9.16667 12.5C11.1808 12.5 13.3333 13.3758 13.3333 15.8333C13.3333 16.0543 13.4211 16.2663 13.5774 16.4226C13.7337 16.5789 13.9457 16.6667 14.1667 16.6667C14.3877 16.6667 14.5996 16.5789 14.7559 16.4226C14.9122 16.2663 15 16.0543 15 15.8333L15 0.833333C15 0.61232 14.9122 0.400358 14.7559 0.244078C14.5996 0.0877974 14.3877 1.38778e-16 14.1667 0L14.1667 2.31296e-17ZM7.4475 17.1825C7.5027 17.3072 7.52591 17.4436 7.51504 17.5795C7.50416 17.7154 7.45954 17.8464 7.38523 17.9607C7.31091 18.075 7.20924 18.169 7.08944 18.234C6.96964 18.2991 6.8355 18.3332 6.69917 18.3333C6.50033 18.3332 6.30581 18.2753 6.13924 18.1667C5.97267 18.0582 5.84121 17.9035 5.76083 17.7217L3.42083 12.5L5.29917 12.5L7.4475 17.1825ZM13.3333 12.1667C12.1427 11.2493 10.6686 10.7776 9.16667 10.8333L3.33333 10.8333C2.89131 10.8333 2.46738 10.6577 2.15482 10.3452C1.84226 10.0326 1.66667 9.60869 1.66667 9.16667L1.66667 7.5C1.66667 7.05797 1.84226 6.63405 2.15482 6.32149C2.46738 6.00893 2.89131 5.83333 3.33333 5.83333L9.16667 5.83333C10.6681 5.89025 12.1422 5.42002 13.3333 4.50417L13.3333 12.1667ZM19.9167 12.8767C19.8678 12.9746 19.8001 13.062 19.7174 13.1338C19.6347 13.2056 19.5387 13.2604 19.4349 13.2951C19.331 13.3298 19.2213 13.3436 19.1121 13.3359C19.0029 13.3281 18.8963 13.299 18.7983 13.25L17.1317 12.4167C16.9339 12.3179 16.7834 12.1445 16.7134 11.9348C16.6434 11.7251 16.6595 11.4961 16.7583 11.2983C16.8571 11.1005 17.0305 10.9501 17.2402 10.8801C17.4499 10.81 17.6789 10.8262 17.8767 10.925L19.5433 11.7583C19.7401 11.8571 19.8898 12.0297 19.9598 12.2384C20.0297 12.4472 20.0142 12.6751 19.9167 12.8725L19.9167 12.8767ZM16.7583 5.37667C16.7094 5.27873 16.6802 5.17211 16.6725 5.06289C16.6647 4.95367 16.6786 4.84399 16.7133 4.74013C16.7479 4.63628 16.8027 4.54027 16.8745 4.4576C16.9463 4.37493 17.0337 4.30722 17.1317 4.25833L18.7983 3.425C18.9961 3.32621 19.2251 3.31004 19.4348 3.38005C19.6446 3.45007 19.8179 3.60053 19.9167 3.79833C20.0155 3.99614 20.0316 4.22509 19.9616 4.43482C19.8916 4.64455 19.7411 4.81787 19.5433 4.91667L17.8767 5.75C17.7787 5.79896 17.6721 5.82815 17.5629 5.83588C17.4537 5.84362 17.344 5.82976 17.2401 5.79508C17.1363 5.76041 17.0403 5.70561 16.9576 5.63382C16.8749 5.56203 16.8072 5.47464 16.7583 5.37667L16.7583 5.37667ZM16.6667 8.33333C16.6667 8.11232 16.7545 7.90036 16.9107 7.74408C17.067 7.5878 17.279 7.5 17.5 7.5L19.1667 7.5C19.3877 7.5 19.5996 7.5878 19.7559 7.74408C19.9122 7.90036 20 8.11232 20 8.33333C20 8.55435 19.9122 8.76631 19.7559 8.92259C19.5996 9.07887 19.3877 9.16667 19.1667 9.16667L17.5 9.16667C17.279 9.16667 17.067 9.07887 16.9107 8.92259C16.7545 8.76631 16.6667 8.55435 16.6667 8.33333Z" fill="#a21d35" /></svg>
              </div>
            </div>
            <Shared75AFBE data-figma-node="I5217:17063;5217:16104" className="box-border self-stretch min-w-0 h-auto shrink-0" label={"Promotion"} description={"Offers and Campaigns"} />
          </Button>
          <Button data-figma-node="5217:17064" data-figma-component="5217:16132" type="button" data-figma-action="act_7b13b11585e8" aria-pressed={selectedType === ACTIVITY_TYPES[1]} disabled={busy} onClick={(e) => { e.preventDefault(); screenData.setField("activity-type", ACTIVITY_TYPES[1]); }} className="p-0 box-border flex-1 min-w-[184px] h-[153px] max-[682px]:h-auto max-[682px]:min-h-[153px] rounded-[8px] relative flex flex-col items-center justify-center gap-3 border-[#e2d9d0] border-[1px] pt-[15px] pr-[15px] pb-[15px] pl-[15px] bg-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 hover:bg-surface shadow-none">
            <div data-figma-node="I5217:17064;5217:16128" data-figma-component="5217:16107" className="box-border w-[50px] h-[50px] shrink-0 rounded-[100px] relative flex flex-row items-center justify-center gap-1.5 border-[#e2d9d0] border-[1px] pt-[5px] pr-[11px] pb-[5px] pl-[11px] bg-color-9">
              <div data-figma-node="I5217:17064;5217:16128;5217:16113" data-figma-component="5121:8558" className="box-border w-[20px] shrink-0 h-[20px] overflow-hidden relative block">
                <svg data-figma-node="I5217:17064;5217:16128;5217:16113;403:404" viewBox="0 0 16.67 20" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[10%] w-[85%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M12.5 11.6667C12.5 11.8877 12.4122 12.0997 12.2559 12.2559C12.0996 12.4122 11.8877 12.5 11.6667 12.5L5 12.5C4.77899 12.5 4.56702 12.4122 4.41074 12.2559C4.25446 12.0997 4.16667 11.8877 4.16667 11.6667C4.16667 11.4457 4.25446 11.2337 4.41074 11.0774C4.56702 10.9211 4.77899 10.8334 5 10.8334L11.6667 10.8334C11.8877 10.8334 12.0996 10.9211 12.2559 11.0774C12.4122 11.2337 12.5 11.4457 12.5 11.6667ZM9.16667 14.1667L5 14.1667C4.77899 14.1667 4.56702 14.2545 4.41074 14.4108C4.25446 14.567 4.16667 14.779 4.16667 15C4.16667 15.221 4.25446 15.433 4.41074 15.5893C4.56702 15.7456 4.77899 15.8334 5 15.8334L9.16667 15.8334C9.38768 15.8334 9.59964 15.7456 9.75592 15.5893C9.9122 15.433 10 15.221 10 15C10 14.779 9.9122 14.567 9.75592 14.4108C9.59964 14.2545 9.38768 14.1667 9.16667 14.1667ZM16.6667 8.73752L16.6667 15.8334C16.6653 16.938 16.2259 17.9971 15.4448 18.7782C14.6637 19.5593 13.6047 19.9987 12.5 20L4.16667 20C3.062 19.9987 2.00296 19.5593 1.22185 18.7782C0.440735 17.9971 0.00132321 16.938 0 15.8334L0 4.16669C0.00132321 3.06202 0.440735 2.00298 1.22185 1.22187C2.00296 0.440754 3.062 0.00134242 4.16667 1.92072e-05L7.92917 1.92072e-05C8.69552 -0.00195323 9.45465 0.148009 10.1627 0.441235C10.8707 0.734461 11.5136 1.16513 12.0542 1.70835L14.9575 4.61335C15.501 5.15355 15.932 5.79623 16.2254 6.50416C16.5187 7.2121 16.6687 7.9712 16.6667 8.73752L16.6667 8.73752ZM10.8758 2.88669C10.6136 2.63265 10.3191 2.41412 10 2.23669L10 5.83335C10 6.05437 10.0878 6.26633 10.2441 6.42261C10.4004 6.57889 10.6123 6.66669 10.8333 6.66669L14.43 6.66669C14.2525 6.34768 14.0336 6.05347 13.7792 5.79169L10.8758 2.88669ZM15 8.73752C15 8.60002 14.9733 8.46835 14.9608 8.33335L10.8333 8.33335C10.1703 8.33335 9.53441 8.06996 9.06557 7.60112C8.59672 7.13228 8.33333 6.49639 8.33333 5.83335L8.33333 1.70585C8.19833 1.69335 8.06583 1.66669 7.92917 1.66669L4.16667 1.66669C3.50363 1.66669 2.86774 1.93008 2.3989 2.39892C1.93006 2.86776 1.66667 3.50364 1.66667 4.16669L1.66667 15.8334C1.66667 16.4964 1.93006 17.1323 2.3989 17.6011C2.86774 18.07 3.50363 18.3334 4.16667 18.3334L12.5 18.3334C13.163 18.3334 13.7989 18.07 14.2678 17.6011C14.7366 17.1323 15 16.4964 15 15.8334L15 8.73752Z" fill="#a21d35" /></svg>
              </div>
            </div>
            <Shared75AFBE data-figma-node="I5217:17064;5217:16104" className="box-border self-stretch min-w-0 h-auto shrink-0" label={"Content"} description={"Stories and Sends"} />
          </Button>
          <Button data-figma-node="5217:17065" data-figma-component="5217:16132" type="button" data-figma-action="act_fd861928229b" aria-pressed={selectedType === ACTIVITY_TYPES[2]} disabled={busy} onClick={(e) => { e.preventDefault(); screenData.setField("activity-type", ACTIVITY_TYPES[2]); }} className="p-0 box-border flex-1 min-w-[184px] h-[153px] max-[682px]:h-auto max-[682px]:min-h-[153px] rounded-[8px] relative flex flex-col items-center justify-center gap-3 border-[#e2d9d0] border-[1px] pt-[15px] pr-[15px] pb-[15px] pl-[15px] bg-surface cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 hover:bg-surface shadow-none">
            <div data-figma-node="I5217:17065;5217:16128" data-figma-component="5217:16110" className="box-border w-[50px] h-[50px] shrink-0 rounded-[100px] relative flex flex-row items-center justify-center gap-1.5 border-[#e2d9d0] border-[1px] pt-[5px] pr-[11px] pb-[5px] pl-[11px] bg-color-9">
              <div data-figma-node="I5217:17065;5217:16128;5217:17157" data-figma-component="5121:9541" className="box-border w-[20px] shrink-0 h-[20px] overflow-hidden relative block">
                <svg data-figma-node="I5217:17065;5217:16128;5217:17157;403:1115" viewBox="0 0 20 20" preserveAspectRatio="none" aria-hidden="true" className="box-border absolute left-[0%] w-[100%]! top-[0%] h-[100%]! pointer-events-none overflow-visible"><path d="M10 0C8.02219 6.4763e-16 6.08879 0.58649 4.4443 1.6853C2.79981 2.78412 1.51809 4.3459 0.761209 6.17317C0.00433286 8.00043 -0.193701 10.0111 0.192152 11.9509C0.578004 13.8907 1.53041 15.6725 2.92894 17.0711C4.32746 18.4696 6.10929 19.422 8.0491 19.8079C9.98891 20.1937 11.9996 19.9957 13.8268 19.2388C15.6541 18.4819 17.2159 17.2002 18.3147 15.5557C19.4135 13.9112 20 11.9778 20 10C19.9971 7.34872 18.9426 4.80684 17.0679 2.9321C15.1932 1.05736 12.6513 0.00286757 10 5.55112e-16L10 0ZM10.8333 18.2908L10.8333 16.6667C10.8333 16.4457 10.7455 16.2337 10.5893 16.0774C10.433 15.9211 10.221 15.8333 10 15.8333C9.77899 15.8333 9.56703 15.9211 9.41075 16.0774C9.25447 16.2337 9.16667 16.4457 9.16667 16.6667L9.16667 18.2908C7.25515 18.0962 5.46932 17.248 4.11068 15.8893C2.75204 14.5307 1.9038 12.7449 1.70917 10.8333L3.33334 10.8333C3.55435 10.8333 3.76631 10.7455 3.92259 10.5893C4.07887 10.433 4.16667 10.221 4.16667 10C4.16667 9.77899 4.07887 9.56703 3.92259 9.41074C3.76631 9.25447 3.55435 9.16667 3.33334 9.16667L1.70917 9.16667C1.9038 7.25514 2.75204 5.46932 4.11068 4.11068C5.46932 2.75203 7.25515 1.9038 9.16667 1.70917L9.16667 3.33333C9.16667 3.55435 9.25447 3.76631 9.41075 3.92259C9.56703 4.07887 9.77899 4.16667 10 4.16667C10.221 4.16667 10.433 4.07887 10.5893 3.92259C10.7455 3.76631 10.8333 3.55435 10.8333 3.33333L10.8333 1.70917C12.7449 1.9038 14.5307 2.75203 15.8893 4.11068C17.248 5.46932 18.0962 7.25514 18.2908 9.16667L16.6667 9.16667C16.4457 9.16667 16.2337 9.25447 16.0774 9.41074C15.9211 9.56703 15.8333 9.77899 15.8333 10C15.8333 10.221 15.9211 10.433 16.0774 10.5893C16.2337 10.7455 16.4457 10.8333 16.6667 10.8333L18.2908 10.8333C18.0962 12.7449 17.248 14.5307 15.8893 15.8893C14.5307 17.248 12.7449 18.0962 10.8333 18.2908L10.8333 18.2908ZM13.3333 10C13.3333 10.221 13.2455 10.433 13.0893 10.5893C12.933 10.7455 12.721 10.8333 12.5 10.8333L10.8333 10.8333L10.8333 12.5C10.8333 12.721 10.7455 12.933 10.5893 13.0893C10.433 13.2455 10.221 13.3333 10 13.3333C9.77899 13.3333 9.56703 13.2455 9.41075 13.0893C9.25447 12.933 9.16667 12.721 9.16667 12.5L9.16667 10.8333L7.5 10.8333C7.27899 10.8333 7.06703 10.7455 6.91075 10.5893C6.75447 10.433 6.66667 10.221 6.66667 10C6.66667 9.77899 6.75447 9.56703 6.91075 9.41074C7.06703 9.25447 7.27899 9.16667 7.5 9.16667L9.16667 9.16667L9.16667 7.5C9.16667 7.27899 9.25447 7.06703 9.41075 6.91074C9.56703 6.75446 9.77899 6.66667 10 6.66667C10.221 6.66667 10.433 6.75446 10.5893 6.91074C10.7455 7.06703 10.8333 7.27899 10.8333 7.5L10.8333 9.16667L12.5 9.16667C12.721 9.16667 12.933 9.25447 13.0893 9.41074C13.2455 9.56703 13.3333 9.77899 13.3333 10Z" fill="#a21d35" /></svg>
              </div>
            </div>
            <Shared75AFBE data-figma-node="I5217:17065;5217:16104" className="box-border self-stretch min-w-0 h-auto shrink-0" label={"Focus"} description={"Seasonal Priorities"} />
          </Button>
        </div>
        {typeError ? <p id="figma-field-error-activity-type" className="font-onest text-[12px] font-[400] leading-[15px] text-[#a21d35]">{typeError}</p> : null}
      </div>
      <form id="create-activity-form" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-4" aria-busy={busy || undefined} onSubmit={(e) => { e.preventDefault(); void screenData.submit().then((ok) => { if (ok) closeActivityModal(); }); }}>
        <div className="relative w-full min-w-0 flex flex-col items-start gap-1.5">
          <label htmlFor="activity-name" className="box-border w-max max-w-[min(120px,100%)] h-auto min-h-[15px] shrink-0 font-onest text-[12px] font-[700] leading-[15px] tracking-[0.48px] uppercase text-left whitespace-nowrap text-color-11">Activity name</label>
          <Input id="activity-name" name="activity-name" data-figma-field="activity-name" {...figmaFieldProps("activity-name")} type="text" placeholder="e.g., Q4 Product Launch Campaign" aria-label="Activity name" aria-required="true" className="box-border self-stretch min-w-0 h-[44px] max-[519px]:h-auto max-[519px]:min-h-[44px] shrink-0 rounded-[8px] shadow-none ring-0 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary border-[#e2d9d0] border-[1px] bg-surface pt-[10px] pr-[12px] pb-[10px] pl-[12px] text-color-27 placeholder:text-[#9ca3af] hover:bg-surface" />
          {nameError ? <p id="figma-field-error-activity-name" className="font-onest text-[12px] font-[400] leading-[15px] text-[#a21d35]">{nameError}</p> : null}
          {busy ? <Skeleton className="pointer-events-none absolute inset-0 rounded-[8px]" aria-hidden /> : null}
        </div>
        <div className="relative w-full min-w-0">
          <Shared3F624F className="box-border self-stretch min-w-0 h-auto shrink-0" />
          {busy ? <Skeleton className="pointer-events-none absolute inset-0 rounded-[8px]" aria-hidden /> : null}
        </div>
        <input type="hidden" name="end-date" {...figmaFieldProps("end-date")} />
        <div className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-col items-start gap-1.5" role="list" aria-label="Existing activities">
          {!loaded && !error ? <Skeleton className="h-[18px] w-full rounded-[8px]" /> : null}
          {loaded && error ? (
            <div className="box-border self-stretch min-w-0 flex flex-row items-center justify-between gap-3">
              <p className="font-onest text-[14px] font-[500] leading-[18px] text-text-primary">{error}</p>
              <Button type="button" onClick={() => screenData.reload()} className="p-0 box-border h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[8px] pr-[12px] pb-[8px] pl-[12px] inline-flex items-center justify-center bg-transparent hover:bg-surface text-text-primary shadow-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current">Retry</Button>
            </div>
          ) : null}
          {loaded && !error && items.length === 0 ? (
            <p className="font-onest text-[14px] font-[500] leading-[18px] text-text-secondary">No activities yet.</p>
          ) : null}
          {items.map((item, index) => {
            const id = String(item.id ?? index);
            const name = String(item.activity_name ?? item.title ?? item.name ?? "");
            const type = String(item.activity_type ?? "");
            const description = String(item.description ?? "");
            return (
              <div key={id} role="listitem" className="box-border self-stretch min-w-0 h-auto rounded-[8px] relative flex flex-col items-start gap-1 border-[#e2d9d0] border-[1px] pt-[10px] pr-[12px] pb-[10px] pl-[12px] bg-surface">
                <p className="box-border self-stretch min-w-0 h-auto min-h-[18px] font-onest text-[14px] font-[600] leading-[18px] text-left text-text-primary">{name}</p>
                {type ? <p className="box-border self-stretch min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[400] leading-[15px] text-left text-text-secondary">{type}</p> : null}
                {description ? <p className="box-border self-stretch min-w-0 h-auto min-h-[15px] font-onest text-[12px] font-[400] leading-[15px] text-left text-text-secondary">{description}</p> : null}
              </div>
            );
          })}
        </div>
      </form>
      <div data-figma-node="5217:17066" className="box-border self-stretch min-w-0 h-[1px] shrink-0 bg-border" />
      <div data-figma-node="5217:17067" className="box-border self-stretch min-w-0 h-auto shrink-0 relative flex flex-row items-start justify-end gap-3">
        <Button data-figma-node="5217:17068" type="button" onClick={(e) => { e.preventDefault(); requestClose(screenData.values); }} className="p-0 box-border w-max h-auto rounded-[6px] min-w-[78px] border-[#e2d9d0] border-[1px] pt-[10px] pr-[16px] pb-[10px] pl-[16px] inline-flex items-center justify-start whitespace-nowrap bg-transparent hover:bg-[#ffffff] hover:text-[#0b0b0b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 shadow-none"><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-color-11">Cancel</span></Button>
        <Button data-figma-node="5217:17070" type="submit" form="create-activity-form" data-figma-action="act_1da4ed4b928a" disabled={busy} aria-busy={busy || undefined} {...figmaActionProps("act_1da4ed4b928a")} onClick={(e) => { e.preventDefault(); void screenData.submit().then((ok) => { if (ok) closeActivityModal(); }); }} className="p-0 box-border w-max h-auto rounded-[6px] min-w-[109px] pt-[10px] pr-[20px] pb-[10px] pl-[20px] inline-flex items-center justify-start whitespace-nowrap bg-primary hover:opacity-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-50 gap-0 hover:bg-primary shadow-none"><span className="font-onest text-[14px] font-[700] leading-[18px] text-left whitespace-nowrap text-surface">Next Step</span>{busy ? <span className="sr-only">Creating</span> : null}</Button>
      </div>
    </section>
  );
}
