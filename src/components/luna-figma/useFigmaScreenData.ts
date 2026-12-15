/** luna-spec-codegen: data-hook — wire API data here; do not restyle.
 * Consumed reads (role read, non-empty fields) use resolveBoundRead from
 * figmaMockReads.ts inside loadReads.
 */
"use client";

export {
  FigmaScreenDataProvider,
  closeFigmaDialog,
  closeActivityModal,
  closeCategoryModal,
  closeHolidayModal,
  consumeActivityEndDate,
  CREATE_ACTIVITY_ACTION,
  figmaActionProps,
  figmaFieldError,
  figmaFieldProps,
  figmaUnresolvedActionProps,
  formatEventRange,
  formatHolidayDate,
  hasFigmaDialog,
  isActivityFormDirty,
  isCategoryFormDirty,
  isHolidayFormDirty,
  openCreateActivityModal,
  openFigmaDialog,
  triggerFigmaReload,
  useCurrentUser,
  useDialogState,
  useFigmaActionProps,
  useFigmaScreenData,
  usePublishedItems,
  deletePublishedCalendarNote,
  deletePublishedEvent,
  deletePublishedHoliday,
} from "./FigmaScreenRuntime";

export type { FigmaActionBinding, FigmaFieldBinding } from "./FigmaScreenRuntime";
