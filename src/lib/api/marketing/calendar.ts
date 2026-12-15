import apiClient from "@/lib/api/client";
import { marketingPaths } from "@/lib/api/marketing/paths";
import type {
  ApiSuccessResponse,
  CalendarResponseData,
  CreateNoteRequest,
  NoteData,
  UpdateNoteRequest,
} from "@/types/api";

export type CalendarQuery = {
  view?: "feed" | "historical";
  search?: string;
  start_date?: string;
  end_date?: string;
  page?: number;
  limit?: number;
};

export async function fetchCalendar(params?: CalendarQuery) {
  const { data } = await apiClient.get<ApiSuccessResponse<CalendarResponseData>>(
    marketingPaths.calendar,
    { params },
  );
  return data;
}

export async function createCalendarNote(body: CreateNoteRequest) {
  const { data } = await apiClient.post<ApiSuccessResponse<NoteData>>(
    marketingPaths.calendarNotes,
    body,
  );
  return data;
}

export async function updateCalendarNote(noteId: string, body: UpdateNoteRequest) {
  const { data } = await apiClient.put<ApiSuccessResponse<NoteData>>(
    marketingPaths.calendarNoteById(noteId),
    body,
  );
  return data;
}

export async function deleteCalendarNote(noteId: string) {
  await apiClient.delete(marketingPaths.calendarNoteById(noteId));
}
