"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  figmaPageParams,
  publishReadPayload,
  clearReadPayloads,
  useFigmaPayloadVersion,
  useFigmaRequestedPage,
} from "./figmaDisplay";
import {
  figmaReadOperations,
  figmaWriteOperations,
  requestBodyFor,
  valuesFromResponse,
  validateValues,
  fieldErrorsFromResponse,
  type FigmaFieldValues,
  type FigmaOperation,
} from "./figmaFieldContract";
import { resolveBoundRead } from "./figmaMockReads";
import { getFigmaMonth, subscribeFigmaMonth } from "./FigmaPatterns";
import {
  ACCESS_TOKEN_KEY,
  REFRESH_TOKEN_KEY,
  SESSION_REJECTED_KEY,
  UNAUTHORIZED_EVENT,
} from "@/lib/auth/constants";
import { fetchEvents } from "@/lib/api/marketing/events";
import {
  createCalendarNote,
  deleteCalendarNote,
  fetchCalendar,
  updateCalendarNote,
} from "@/lib/api/marketing/calendar";
import { getApiErrorMessage } from "@/lib/api/errors";
import axios from "axios";
import type { CalendarQuery } from "@/lib/api/marketing/calendar";
import type { EventsQuery } from "@/lib/api/marketing/events";
import type { CreateNoteRequest, UpdateNoteRequest } from "@/types/api";

export type FigmaFieldBinding = {
  value?: string;
  onChange?: (event: { target: { value: string } }) => void;
  onBlur?: (event: { target: { value: string } }) => void;
  disabled?: boolean;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  title?: string;
};

export type FigmaActionBinding = {
  onClick?: (event: { preventDefault: () => void }) => void;
  disabled?: boolean;
};

const ROUTE_FRAMES: Readonly<Record<string, readonly string[]>> = {
  "": ["5329:12027"],
  "my-profile": ["5329:12027"],
  "week-calendar-default": ["5602:71490"],
  "marketing-team-member-manage-holiday": ["5621:28270", "5621:28800"],
  "manage-holiday": ["5621:28270", "5621:28800"],
  "marketing/calendar/add-holiday": ["5621:28270", "5621:28800"],
  "marketing-team-member-manage-category": ["5449:19126", "5359:17278"],
  "manage-category": ["5449:19126", "5359:17278"],
  "marketing-team-member/category/new": ["5449:19126", "5359:17278"],
};

const ACTION_DESTINATIONS: Readonly<Record<string, string>> = {
  act_0108593653ae: "/week-calendar-default",
  act_0b52f00d4464: "/marketing-team-member-manage-users",
  act_0f1c5f740384: "/monthly-calendar-historical-view",
  act_ed2875c8f17c: "/marketing-team-member-week-calendar-historical",
  act_6460d2bfa6d4: "/week-calendar-default",
  act_c1ed8bfe7f11: "/week-calendar-default",
  act_860bce35c6ee: "/monthly-calendar-historical-view",
  act_9b8446277dda: "/week-calendar-default",
  act_a9b8b4dbf4c5: "/week-calendar-default",
  act_775e99f73f5b: "/week-calendar-default",
  act_343c44276459: "/week-calendar-default",
  act_499abfb5824f: "/monthly-calendar-historical-view",
  act_caaf16a118b9: "/monthly-calendar-historical-view",
  act_2be714331235: "/week-calendar-default",
  act_682a7a535751: "/week-calendar-default",
  act_5dacece3ba1d: "/week-calendar-default",
};

const SUBMIT_ACTIONS = new Set<string>(["act_fb3c8e04cdf0", "act_1da4ed4b928a"]);

const CLOSE_ACTIONS = new Set<string>([
  "act_3e52a9e8a905",
  "act_9cb2d6ba2b8b",
  "act_084002b35e7a",
  "act_47a65406f291",
  "act_4acaeab4fb49",
  "act_31057a6ab9c4",
  "act_e41ad4a168bc",
  "act_e8c842f8c0ef",
  "act_e298ac259136",
  "act_87aa11910314",
  "act_843f9ef07e04",
  "act_610642e70be9",
  "act_18fc983c2795",
  "act_3ed96b41126b",
  "act_e16f6fb1d98b",
  "act_9167c77e843f",
  "act_066ff35033af",
  "act_4d0d41980c96",
  "act_8e7dfd94745a",
  "act_fb19efc84982",
  "act_e54eb5cc83d4",
  "act_dc40cbd8e8b6",
  "act_0405fb82335d",
  "act_be37233c02a1",
]);

const PAGED_PATHS = new Set([
  "/api/v1/marketing-team-member/holidays",
  "/api/v1/marketing-team-member/events",
  "/api/v1/marketing-team-member/calendar",
]);

const PERIOD_PATHS = new Set([
  "/api/v1/marketing-team-member/events",
  "/api/v1/marketing-team-member/calendar",
]);

type RouterLike = { push: (href: string) => void; back: () => void; replace: (href: string) => void };

let routerRef: RouterLike | null = null;
let reloadReadsRef: (() => void) | null = null;

const _dialogListeners = new Set<(actionId: string | null) => void>();
const _dialogHosts = new Map<string, number>();

export function openFigmaDialog(actionId: string): void {
  _dialogListeners.forEach((fn) => fn(actionId));
}

export function hasFigmaDialog(actionId: string): boolean {
  return (_dialogHosts.get(actionId) ?? 0) > 0;
}

export function closeFigmaDialog(): void {
  _dialogListeners.forEach((fn) => fn(null));
}

const ADD_HOLIDAY_PATH = "/marketing/calendar/add-holiday";
const ADD_CATEGORY_PATH = "/marketing-team-member/category/new";

export function closeHolidayModal(): void {
  closeFigmaDialog();
  if (typeof window === "undefined") return;
  if (!window.location.pathname.includes(ADD_HOLIDAY_PATH)) return;
  if (window.history.length > 1) {
    routerRef?.back();
  } else {
    routerRef?.replace("/week-calendar-default");
  }
}

export function isHolidayFormDirty(values: FigmaFieldValues): boolean {
  return ["holiday-name", "start-date", "end-date"].some((field) => String(values[field] ?? "").trim() !== "");
}

export function closeCategoryModal(): void {
  closeFigmaDialog();
  if (typeof window === "undefined") return;
  if (!window.location.pathname.includes(ADD_CATEGORY_PATH)) return;
  if (window.history.length > 1) {
    routerRef?.back();
  } else {
    routerRef?.replace("/marketing-team-member-manage-category");
  }
}

export function isCategoryFormDirty(values: FigmaFieldValues): boolean {
  return ["title", "description"].some((field) => String(values[field] ?? "").trim() !== "");
}

export const CREATE_ACTIVITY_ACTION = "act_0ccd4ea35d40";

let pendingActivityEndDate = "";
let activityEndDateSink: ((iso: string) => void) | null = null;

function isoFromCalendarCell(target: EventTarget | null): string {
  const now = new Date();
  const month = getFigmaMonth();
  const year = month?.year ?? now.getFullYear();
  const monthIndex = month?.month ?? now.getMonth();
  const dayLabel = target instanceof HTMLElement ? target.querySelector("p")?.textContent?.trim() ?? "" : "";
  const parsed = Number.parseInt(dayLabel, 10);
  const lastDay = new Date(year, monthIndex + 1, 0).getDate();
  const day = Number.isFinite(parsed) && parsed >= 1 && parsed <= lastDay ? parsed : now.getDate();
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function openCreateActivityModal(event: { preventDefault: () => void; currentTarget?: EventTarget | null }): void {
  event.preventDefault();
  pendingActivityEndDate = isoFromCalendarCell(event.currentTarget ?? null);
  activityEndDateSink?.(pendingActivityEndDate);
  openFigmaDialog(CREATE_ACTIVITY_ACTION);
}

export function consumeActivityEndDate(): string {
  const value = pendingActivityEndDate;
  pendingActivityEndDate = "";
  return value;
}

export function closeActivityModal(): void {
  closeFigmaDialog();
}

export function isActivityFormDirty(values: FigmaFieldValues): boolean {
  return ["activity-name", "activity-type", "description"].some((field) => String(values[field] ?? "").trim() !== "");
}

export function useDialogState(actionId: string): { isOpen: boolean; close: () => void } {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const listener = (id: string | null) => setIsOpen(id === actionId);
    _dialogListeners.add(listener);
    _dialogHosts.set(actionId, (_dialogHosts.get(actionId) ?? 0) + 1);
    return () => {
      _dialogListeners.delete(listener);
      _dialogHosts.set(actionId, (_dialogHosts.get(actionId) ?? 1) - 1);
    };
  }, [actionId]);
  return { isOpen, close: closeFigmaDialog };
}

export function useCurrentUser(): { name: string; avatarUrl: string } {
  return { name: "", avatarUrl: "" };
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function clearLocalSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  window.localStorage.setItem(SESSION_REJECTED_KEY, "1");
  window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
  clearReadPayloads();
}

function persistTokenPair(payload: unknown): void {
  const record = asRecord(payload);
  if (!record || typeof window === "undefined") return;
  if (typeof record.access_token === "string" && record.access_token) {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, record.access_token);
    window.localStorage.removeItem(SESSION_REJECTED_KEY);
  }
  if (typeof record.refresh_token === "string" && record.refresh_token) {
    window.localStorage.setItem(REFRESH_TOKEN_KEY, record.refresh_token);
  }
}

function envelopeMessage(body: unknown, fallback: string): string {
  const record = asRecord(body);
  return typeof record?.message === "string" && record.message ? record.message : fallback;
}

function unwrapPayload(body: unknown): unknown {
  const record = asRecord(body);
  if (record && "data" in record) {
    return record.data;
  }
  return body;
}

function extractList(body: unknown): Record<string, unknown>[] {
  const outer = asRecord(body);
  const data = asRecord(unwrapPayload(body)) ?? outer;
  const keys = ["holidays", "events", "items", "activities", "notes", "results"];
  for (const key of keys) {
    const fromData = data?.[key];
    if (Array.isArray(fromData)) {
      return fromData as Record<string, unknown>[];
    }
    const fromOuter = outer?.[key];
    if (Array.isArray(fromOuter)) {
      return fromOuter as Record<string, unknown>[];
    }
  }
  if (Array.isArray(body)) {
    return body as Record<string, unknown>[];
  }
  if (Array.isArray(unwrapPayload(body))) {
    return unwrapPayload(body) as Record<string, unknown>[];
  }
  return [];
}

const publishedLists = new Map<string, Record<string, unknown>[]>();
const publishedLoaded = new Map<string, boolean>();
const publishedErrors = new Map<string, string>();

function listKey(method: string, path: string): string {
  return `${method.toUpperCase()} ${path}`;
}

function rememberList(method: string, path: string, body: unknown): void {
  publishedLists.set(listKey(method, path), extractList(body));
  publishedLoaded.set(listKey(method, path), true);
  publishedErrors.delete(listKey(method, path));
}

function normalizeListPayload(body: unknown): unknown {
  const outer = asRecord(body);
  if (!outer) return body;
  const data = asRecord(outer.data) ?? outer;
  const list = Array.isArray(data.holidays)
    ? data.holidays
    : Array.isArray(data.events)
      ? data.events
      : Array.isArray(data.activities)
        ? data.activities
        : Array.isArray(data.items)
          ? data.items
          : Array.isArray(outer.data)
            ? outer.data
            : null;
  if (!list) return body;
  const total = data.total ?? data.total_count ?? data.count;
  return {
    ...outer,
    data: {
      ...data,
      items: list,
      ...(typeof total === "number" ? { total } : {}),
    },
  };
}

export function usePublishedItems(method: string, path: string): {
  items: Record<string, unknown>[];
  loaded: boolean;
  error: string;
} {
  useFigmaPayloadVersion();
  const key = listKey(method, path);
  return {
    items: publishedLists.get(key) ?? [],
    loaded: publishedLoaded.get(key) === true,
    error: publishedErrors.get(key) ?? "",
  };
}

function apiBase(): string {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8001";
  return raw.replace(/\/$/, "");
}

function joinUrl(path: string, query?: Record<string, string | number | undefined>): string {
  const base = apiBase();
  const origin = base || (typeof window !== "undefined" ? window.location.origin : "http://localhost");
  const url = new URL(path, origin.endsWith("/") ? origin : `${origin}/`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return base ? url.toString() : `${url.pathname}${url.search}`;
}

type ApiResult = { ok: true; status: number; body: unknown } | { ok: false; status: number; body: unknown; message: string };

function queryString(query: Record<string, string | number | undefined> | undefined, key: string): string | undefined {
  const value = query?.[key];
  if (typeof value === "string" && value) return value;
  return undefined;
}

function queryNumber(query: Record<string, string | number | undefined> | undefined, key: string): number | undefined {
  const value = query?.[key];
  return typeof value === "number" ? value : undefined;
}

async function marketingListRead(
  path: string,
  query?: Record<string, string | number | undefined>,
): Promise<ApiResult> {
  try {
    if (path === "/api/v1/marketing-team-member/calendar") {
      const params: CalendarQuery = {
        view: queryString(query, "view") === "historical" ? "historical" : "feed",
        search: queryString(query, "search"),
        start_date: queryString(query, "start_date"),
        end_date: queryString(query, "end_date"),
        page: queryNumber(query, "page"),
        limit: queryNumber(query, "limit"),
      };
      const data = await fetchCalendar(params);
      return { ok: true, status: 200, body: data };
    }
    const params: EventsQuery = {
      start_date: queryString(query, "start_date"),
      end_date: queryString(query, "end_date"),
      search: queryString(query, "search"),
      page: queryNumber(query, "page"),
      limit: queryNumber(query, "limit"),
      sort: queryString(query, "sort") as EventsQuery["sort"],
    };
    const data = await fetchEvents(params);
    return { ok: true, status: 200, body: data };
  } catch (error) {
    return marketingWriteError(error);
  }
}

const CALENDAR_NOTES_PATH = "/api/v1/marketing-team-member/calendar/notes";

function marketingWriteError(error: unknown): ApiResult {
  const status = axios.isAxiosError(error) ? error.response?.status ?? 0 : 0;
  if (status === 401) {
    clearLocalSession();
  }
  return {
    ok: false,
    status,
    body: axios.isAxiosError(error) ? error.response?.data ?? null : null,
    message: getApiErrorMessage(error),
  };
}

async function marketingNoteWrite(
  method: string,
  path: string,
  body?: unknown,
): Promise<ApiResult> {
  try {
    if (method === "POST" && path === CALENDAR_NOTES_PATH) {
      const data = await createCalendarNote(body as CreateNoteRequest);
      return { ok: true, status: 201, body: data };
    }
    if (path.startsWith(`${CALENDAR_NOTES_PATH}/`)) {
      const noteId = path.slice(`${CALENDAR_NOTES_PATH}/`.length);
      if (method === "PUT") {
        const data = await updateCalendarNote(noteId, body as UpdateNoteRequest);
        return { ok: true, status: 200, body: data };
      }
      if (method === "DELETE") {
        await deleteCalendarNote(noteId);
        return { ok: true, status: 204, body: null };
      }
    }
    return { ok: false, status: 0, body: null, message: "Unsupported notes request." };
  } catch (error) {
    const status = axios.isAxiosError(error) ? error.response?.status ?? 0 : 0;
    if (status === 401) {
      clearLocalSession();
    }
    return {
      ok: false,
      status,
      body: axios.isAxiosError(error) ? error.response?.data ?? null : null,
      message: getApiErrorMessage(error),
    };
  }
}

async function apiRequest(
  method: string,
  path: string,
  init?: { body?: unknown; query?: Record<string, string | number | undefined> },
): Promise<ApiResult> {
  if (
    method === "GET" &&
    (path === "/api/v1/marketing-team-member/events" ||
      path === "/api/v1/marketing-team-member/calendar")
  ) {
    return marketingListRead(path, init?.query);
  }
  if (
    path === CALENDAR_NOTES_PATH ||
    path.startsWith(`${CALENDAR_NOTES_PATH}/`)
  ) {
    return marketingNoteWrite(method, path, init?.body);
  }
  const headers: Record<string, string> = { Accept: "application/json" };
  if (init?.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem(ACCESS_TOKEN_KEY);
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }
  const url = joinUrl(path, init?.query);
  try {
    const response = await fetch(url, {
      method,
      headers,
      body: init?.body !== undefined ? JSON.stringify(init.body) : undefined,
    });
    let parsed: unknown = null;
    const text = await response.text();
    if (text) {
      try {
        parsed = JSON.parse(text);
      } catch {
        parsed = { message: text };
      }
    }
    if (response.status === 401) {
      clearLocalSession();
    }
    if (!response.ok) {
      const record = asRecord(parsed);
      const message =
        (typeof record?.message === "string" && record.message) ||
        `Request failed (${response.status})`;
      return { ok: false, status: response.status, body: parsed, message };
    }
    return { ok: true, status: response.status, body: parsed };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to connect. Please check your connection.";
    return { ok: false, status: 0, body: null, message };
  }
}

function monthRange(): { start_date: string; end_date: string } {
  const cursor = getFigmaMonth();
  const now = new Date();
  const year = cursor?.year ?? now.getFullYear();
  const monthIndex = cursor?.month ?? now.getMonth();
  const start = new Date(year, monthIndex, 1);
  const end = new Date(year, monthIndex + 1, 0);
  const iso = (date: Date) =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  return { start_date: iso(start), end_date: iso(end) };
}

function queryForRead(op: FigmaOperation, values: FigmaFieldValues): Record<string, string | number | undefined> {
  const query: Record<string, string | number | undefined> = {};
  if (PAGED_PATHS.has(op.path)) {
    const page = figmaPageParams();
    query.page = page.page;
    if (page.limit !== undefined && page.limit <= 100) {
      query.limit = page.limit;
    }
  }
  if (PERIOD_PATHS.has(op.path)) {
    const range = monthRange();
    query.start_date = range.start_date;
    query.end_date = range.end_date;
  }
  if (op.path === "/api/v1/marketing-team-member/calendar") {
    query.view = "feed";
  }
  if (
    op.path === "/api/v1/marketing-team-member/events" ||
    op.path === "/api/v1/marketing-team-member/calendar"
  ) {
    if (query.limit === undefined) {
      query.limit = 100;
    }
  }
  if (op.path.includes("/holidays")) {
    const search = values["search-users"];
    if (typeof search === "string" && search.trim()) {
      query.search = search.trim();
    }
  }
  return query;
}

function localFieldError(field: string, values: FigmaFieldValues): string {
  const raw = values[field];
  const text = typeof raw === "string" ? raw : "";
  if (field === "new-password" || field === "change-password") {
    if (!text.trim()) return "This field is required.";
    if (text.length < 8) return "Use at least 8 characters.";
    if (field === "new-password" && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(text)) {
      return "Use upper, lower, number, and special characters.";
    }
  }
  if (field === "confirm-password") {
    if (!text.trim()) return "This field is required.";
    if (text !== String(values["new-password"] ?? "")) return "Passwords must match.";
  }
  if (field === "email-address" || field === "email") {
    if (!text.trim()) return "This field is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return "Enter a valid email address.";
  }
  if (field === "first-name") {
    if (!text.trim()) return "This field is required.";
    if (text.length > 50) return "Use at most 50 characters.";
  }
  if (field === "last-name") {
    if (!text.trim()) return "This field is required.";
    if (text.length > 50) return "Use at most 50 characters.";
  }
  if (field === "phone-number" && text) {
    if (text.length > 30) return "Use at most 30 characters.";
    if (!/^[+\d][\d\s().-]{6,29}$/.test(text)) return "Enter a valid phone number.";
  }
  if (field === "bio" && text.length > 500) {
    return "Use at most 500 characters.";
  }
  if (field === "current-password") {
    if (!text.trim()) return "This field is required.";
    if (text.length < 8) return "Use at least 8 characters.";
  }
  if (field === "holiday-name" || field === "title" || field === "category-name") {
    if (!text.trim()) return "This field is required.";
    if (text.length > 120) return "Use at most 120 characters.";
  }
  if (field === "activity-name") {
    if (!text.trim()) return "This field is required.";
    if (text.length > 100) return "Use at most 100 characters.";
  }
  if (field === "activity-type") {
    if (!text.trim()) return "This field is required.";
  }
  if (field === "description") {
    if (!text.trim() && String(values["activity-type"] ?? "").trim()) {
      return "This field is required.";
    }
    if (text.length > 500) return "Use at most 500 characters.";
  }
  if (field === "start-date" || field === "end-date") {
    if (!text.trim()) return "This field is required.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return "Enter a valid date.";
    if (field === "end-date") {
      const start = String(values["start-date"] ?? "").trim();
      if (start && text < start) return "End date must be on or after the start date.";
    }
  }
  return "";
}

type ScreenContextValue = {
  routePath: string;
  bound: string;
  values: FigmaFieldValues;
  errors: Record<string, string>;
  submitting: boolean;
  status: string;
  setField: (field: string, value: string) => void;
  blurField: (field: string) => void;
  submit: (intent?: "profile" | "password") => Promise<boolean>;
  reload: () => void;
};

const ScreenCtx = createContext<ScreenContextValue | null>(null);

function framesForRoute(routePath: string): string[] {
  const mapped = ROUTE_FRAMES[routePath];
  if (mapped) return [...mapped];
  const trimmed = routePath.replace(/^\//, "");
  return ROUTE_FRAMES[trimmed] ? [...ROUTE_FRAMES[trimmed]] : [];
}

function collectMountedFrames(routePath: string): string[] {
  const frames = new Set(framesForRoute(routePath));
  if (typeof document !== "undefined") {
    document.querySelectorAll("[data-figma-frame]").forEach((el) => {
      const id = el.getAttribute("data-figma-frame");
      if (id) frames.add(id);
    });
  }
  return [...frames];
}

export function FigmaScreenDataProvider({
  routePath,
  children,
}: {
  routePath?: string;
  children?: ReactNode;
}) {
  const router = useRouter();
  routerRef = router;
  const path = routePath ?? "";
  const requestedPage = useFigmaRequestedPage();
  const [values, setValues] = useState<FigmaFieldValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");
  const [bound, setBound] = useState("");
  const [monthKey, setMonthKey] = useState(() => getFigmaMonth()?.key ?? "");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const valuesRef = useRef(values);
  valuesRef.current = values;
  useEffect(() => {
    activityEndDateSink = (iso: string) => {
      setValues((prev) => ({ ...prev, "end-date": iso }));
    };
    return () => {
      activityEndDateSink = null;
    };
  }, []);
  const searchQuery = typeof values["search-users"] === "string" ? values["search-users"] : "";

  const loadReads = useCallback(async () => {
    const frames = collectMountedFrames(path);
    const ops: FigmaOperation[] = [];
    for (const frameId of frames) {
      ops.push(...figmaReadOperations(frameId));
    }
    if (ops.length === 0) {
      setBound("");
      return;
    }
    setStatus("");
    await Promise.all(
      ops.map(async (op) => {
        if (op.fields.length > 0) {
          const resolved = resolveBoundRead(op);
          if (resolved.mode === "missing") {
            setStatus(resolved.diagnostic);
            return;
          }
          if (resolved.mode === "mock") {
            const mockBody = normalizeListPayload(resolved.body);
            publishReadPayload(op.method, op.path, mockBody);
            rememberList(op.method, op.path, mockBody);
            const next = valuesFromResponse(op, unwrapPayload(resolved.body));
            setValues((prev) => ({ ...prev, ...next }));
            return;
          }
        }
        const result = await apiRequest(op.method, op.path, {
          query: queryForRead(op, valuesRef.current),
        });
        if (!result.ok) {
          const key = listKey(op.method, op.path);
          publishedLoaded.set(key, true);
          publishedErrors.set(key, result.message);
          publishReadPayload(op.method, op.path, result.body);
          setStatus(result.message);
          toast.error(result.message);
          return;
        }
        const body = normalizeListPayload(result.body);
        publishReadPayload(op.method, op.path, body);
        rememberList(op.method, op.path, body);
        const next = valuesFromResponse(op, unwrapPayload(result.body));
        setValues((prev) => ({ ...prev, ...next }));
      }),
    );
    setBound(ops.map((op) => `${op.method} ${op.path}`).join(" "));
  }, [path]);

  useEffect(() => {
    reloadReadsRef = () => {
      void loadReads();
    };
    return () => {
      if (reloadReadsRef) {
        reloadReadsRef = null;
      }
    };
  }, [loadReads]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    void loadReads();
  }, [loadReads, requestedPage, monthKey, debouncedSearch]);

  useEffect(() => {
    return subscribeFigmaMonth(() => {
      const next = getFigmaMonth()?.key ?? "";
      setMonthKey(next);
    });
  }, []);

  useEffect(() => {
    return () => {
      clearReadPayloads();
      publishedLists.clear();
      publishedLoaded.clear();
      publishedErrors.clear();
    };
  }, [path]);

  const setField = useCallback((field: string, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  const blurField = useCallback((field: string) => {
    setValues((prev) => {
      const related = field === "new-password" ? ["new-password", "confirm-password"] : [field];
      setErrors((current) => {
        const next = { ...current };
        for (const name of related) {
          if (name === "confirm-password" && field === "new-password" && !String(prev[name] ?? "").trim()) {
            continue;
          }
          const message = localFieldError(name, prev);
          if (!message) {
            delete next[name];
          } else {
            next[name] = message;
          }
        }
        return next;
      });
      return prev;
    });
  }, []);

  const submit = useCallback(async (intent: "profile" | "password" = "profile") => {
    const frames = collectMountedFrames(path);
    const writes = frames.flatMap((id) => [...figmaWriteOperations(id)]);
    const profileOp = writes.find(
      (op) => op.method === "PUT" && op.path === "/api/v1/marketing-team-member/profile",
    );
    const passwordOp = writes.find(
      (op) => op.method === "PATCH" && op.path === "/api/v1/marketing-team-member/profile/password",
    );
    const activityOp = writes.find(
      (op) => op.method === "POST" && op.path === "/api/v1/marketing-team-member/activities",
    );
    const notePostOp = writes.find(
      (op) => op.method === "POST" && op.path === "/api/v1/marketing-team-member/calendar/notes",
    );
    const notePutOp = writes.find(
      (op) => op.method === "PUT" && op.path === "/api/v1/marketing-team-member/calendar/notes/{id}",
    );
    const editingNoteId = String(valuesRef.current["note-id"] ?? "").trim();
    const noteOp = editingNoteId && notePutOp ? notePutOp : notePostOp;
    const write = activityOp ?? noteOp ?? writes.find((op) => op.submitNodeId !== null) ?? writes[0];
    const current = valuesRef.current;
    const nextErrors: Record<string, string> = {};
    const extraFields: string[] = [];
    const isProfileScreen = path === "my-profile" || path === "";
    const passwordTouched = ["new-password", "confirm-password", "current-password", "change-password"].some(
      (field) => String(current[field] ?? "").trim(),
    );
    const runProfile = isProfileScreen ? intent !== "password" : Boolean(write);
    const runPassword = isProfileScreen && (intent === "password" || passwordTouched);
    if (isProfileScreen && runProfile) {
      extraFields.push("first-name", "last-name", "email-address", "phone-number", "bio");
    }
    if (isProfileScreen && runPassword) {
      extraFields.push("new-password", "confirm-password", "current-password");
    }
    if (path.includes("holiday")) {
      extraFields.push("holiday-name", "start-date", "end-date");
    }
    if (path.includes("category") && !activityOp) {
      extraFields.push("title", "description");
    }
    if (activityOp) {
      extraFields.push("activity-name", "activity-type", "description", "end-date");
    }
    if (noteOp) {
      extraFields.push("title", "description");
    }
    const fields = new Set([...Object.keys(current), ...extraFields]);
    for (const field of fields) {
      if (!runPassword && (field === "new-password" || field === "confirm-password" || field === "current-password" || field === "change-password")) {
        continue;
      }
      if (!runProfile && (field === "first-name" || field === "last-name" || field === "email-address" || field === "phone-number" || field === "bio")) {
        continue;
      }
      const message = localFieldError(field, current);
      if (message) nextErrors[field] = message;
    }
    if (runProfile && profileOp) {
      Object.assign(nextErrors, validateValues(profileOp, current));
    } else if (write && !isProfileScreen) {
      Object.assign(nextErrors, validateValues(write, current));
    }
    if (runPassword && passwordOp) {
      Object.assign(nextErrors, validateValues(passwordOp, current));
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("");
      return false;
    }
    const opsToRun: FigmaOperation[] = [];
    if (runProfile && profileOp) opsToRun.push(profileOp);
    if (runPassword && passwordOp) opsToRun.push(passwordOp);
    if (!isProfileScreen && write) opsToRun.push(write);
    if (opsToRun.length === 0) {
      return false;
    }
    setSubmitting(true);
    setStatus("");
    let ok = true;
    let lastSuccess = "";
    for (const op of opsToRun) {
      const noteId = String(valuesRef.current["note-id"] ?? "").trim();
      const requestPath =
        op.path === "/api/v1/marketing-team-member/calendar/notes/{id}" && noteId
          ? `/api/v1/marketing-team-member/calendar/notes/${noteId}`
          : op.path;
      const result = await apiRequest(op.method, requestPath, {
        body: requestBodyFor(op, valuesRef.current),
      });
      if (!result.ok) {
        ok = false;
        const mapped = fieldErrorsFromResponse(op, result.body);
        if (result.status === 409 && op.path === "/api/v1/marketing-team-member/profile") {
          mapped["email-address"] = mapped["email-address"] || result.message;
        }
        if (result.status === 409 && op.path === "/api/v1/marketing-team-member/holidays") {
          mapped["holiday-name"] = mapped["holiday-name"] || result.message;
        }
        if (result.status === 409 && op.path === "/api/v1/marketing-team-member/categories") {
          mapped["title"] = mapped["title"] || result.message;
        }
        if (result.status === 409 && op.path === "/api/v1/marketing-team-member/activities") {
          mapped["activity-name"] = mapped["activity-name"] || result.message;
        }
        if (Object.keys(mapped).length > 0) {
          setErrors((prev) => ({ ...prev, ...mapped }));
        } else {
          setStatus(result.message);
          toast.error(result.message);
        }
        if (result.status === 401) {
          setStatus(result.message);
        }
        break;
      }
      const payload = unwrapPayload(result.body);
      if (op.method === "PATCH" && op.path === "/api/v1/marketing-team-member/profile/password") {
        persistTokenPair(payload);
        setValues((prev) => ({
          ...prev,
          "current-password": "",
          "new-password": "",
          "confirm-password": "",
          "change-password": "",
        }));
      } else if (op.method === "POST" && op.path === "/api/v1/marketing-team-member/holidays") {
        setValues((prev) => ({
          ...prev,
          "holiday-name": "",
          "start-date": "",
          "end-date": "",
        }));
      } else if (op.method === "POST" && op.path === "/api/v1/marketing-team-member/categories") {
        setValues((prev) => ({
          ...prev,
          title: "",
          description: "",
        }));
      } else if (op.method === "POST" && op.path === "/api/v1/marketing-team-member/activities") {
        setValues((prev) => ({
          ...prev,
          "activity-name": "",
          "activity-type": "",
          description: "",
        }));
      } else if (
        (op.method === "POST" && op.path === "/api/v1/marketing-team-member/calendar/notes") ||
        (op.method === "PUT" && op.path === "/api/v1/marketing-team-member/calendar/notes/{id}")
      ) {
        setValues((prev) => ({
          ...prev,
          title: "",
          description: "",
          "note-id": "",
        }));
      } else {
        const hydrated = valuesFromResponse(op, payload);
        if (Object.keys(hydrated).length > 0) {
          setValues((prev) => ({ ...prev, ...hydrated }));
        }
      }
      lastSuccess = envelopeMessage(result.body, "Saved.");
      setStatus(lastSuccess);
    }
    setSubmitting(false);
    if (ok && lastSuccess) {
      toast.success(lastSuccess);
    }
    if (ok && !isProfileScreen) {
      void loadReads();
    }
    return ok;
  }, [path, loadReads]);

  const value = useMemo<ScreenContextValue>(
    () => ({
      routePath: path,
      bound,
      values,
      errors,
      submitting,
      status,
      setField,
      blurField,
      submit,
      reload: () => {
        void loadReads();
      },
    }),
    [path, bound, values, errors, submitting, status, setField, blurField, submit, loadReads],
  );

  return (
    <ScreenCtx.Provider value={value}>
      {children}
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </ScreenCtx.Provider>
  );
}

function useScreen(): ScreenContextValue {
  const ctx = useContext(ScreenCtx);
  return (
    ctx ?? {
      routePath: "",
      bound: "",
      values: {},
      errors: {},
      submitting: false,
      status: "",
      setField: () => undefined,
      blurField: () => undefined,
      submit: async () => false,
      reload: () => undefined,
    }
  );
}

export function figmaFieldProps(field: string): FigmaFieldBinding {
  const screen = useScreen();
  const value = screen.values[field];
  const error = screen.errors[field];
  return {
    value: typeof value === "string" ? value : typeof value === "boolean" ? String(value) : "",
    onChange: (event) => {
      screen.setField(field, event.target.value);
    },
    onBlur: () => {
      screen.blurField(field);
    },
    disabled: screen.submitting || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `figma-field-error-${field}` : undefined,
    title: error || undefined,
  };
}

export function figmaFieldError(field: string): string {
  const screen = useScreen();
  return screen.errors[field] ?? "";
}

function runAction(action: string, router: RouterLike | null): void {
  const destination = ACTION_DESTINATIONS[action];
  if (destination) {
    router?.push(destination);
    return;
  }
  if (hasFigmaDialog(action)) {
    openFigmaDialog(action);
    return;
  }
  if (CLOSE_ACTIONS.has(action)) {
    closeFigmaDialog();
  }
}

export function figmaActionProps(action: string): FigmaActionBinding {
  const screen = useScreen();
  return {
    disabled: screen.submitting || undefined,
    onClick: (event) => {
      event.preventDefault();
      if (SUBMIT_ACTIONS.has(action)) {
        void screen.submit("profile");
        return;
      }
      runAction(action, routerRef);
    },
  };
}

export function useFigmaActionProps(action: string): FigmaActionBinding {
  const router = useRouter();
  const screen = useScreen();
  const submitting = screen.submitting;
  return useMemo(
    () => ({
      disabled: submitting || undefined,
      onClick: (event: { preventDefault: () => void }) => {
        event.preventDefault();
        if (SUBMIT_ACTIONS.has(action)) {
          void screen.submit("profile");
          return;
        }
        runAction(action, router);
      },
    }),
    [router, action, submitting, screen],
  );
}

export function figmaUnresolvedActionProps(actionId: string): FigmaActionBinding {
  return {
    onClick: () => {
      if (process.env.NODE_ENV !== "production") {
        globalThis.console.warn(
          "[luna] unresolved action clicked:",
          actionId,
          "— no prototype reaction or submit binding found; wire manually.",
        );
      }
    },
  };
}

export function useFigmaScreenData() {
  const screen = useScreen();
  return {
    bound: screen.bound,
    routePath: screen.routePath,
    values: screen.values as Record<string, string>,
    submit: screen.submit,
    submitting: screen.submitting,
    status: screen.status,
    errors: screen.errors,
    reload: screen.reload,
    setField: screen.setField,
  };
}

export function triggerFigmaReload(): void {
  reloadReadsRef?.();
}

export async function deletePublishedHoliday(id: string): Promise<void> {
  await apiRequest("DELETE", `/api/v1/marketing-team-member/holidays/${id}`);
  reloadReadsRef?.();
}

export async function deletePublishedEvent(id: string): Promise<void> {
  await apiRequest("DELETE", `/api/v1/marketing-team-member/events/${id}`);
  reloadReadsRef?.();
}

export async function deletePublishedCalendarNote(id: string): Promise<void> {
  try {
    await deleteCalendarNote(id);
    reloadReadsRef?.();
  } catch (error) {
    toast.error(getApiErrorMessage(error));
  }
}

export function formatHolidayDate(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];

export function formatEventRange(start: unknown, end: unknown): string {
  const startDate = typeof start === "string" ? new Date(start) : null;
  const endDate = typeof end === "string" ? new Date(end) : null;
  if (!startDate || Number.isNaN(startDate.getTime())) return "";
  const startLabel = `${SHORT_MONTHS[startDate.getMonth()]} ${startDate.getDate()}`;
  if (!endDate || Number.isNaN(endDate.getTime())) return startLabel;
  if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
    return `${startLabel} - ${endDate.getDate()}`;
  }
  return `${startLabel} - ${SHORT_MONTHS[endDate.getMonth()]} ${endDate.getDate()}`;
}
