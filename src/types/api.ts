export interface ErrorBody {
  code: string
  details?: unknown | null
}

export interface ApiErrorResponse {
  success: false
  message: string
  error: ErrorBody
  detail: unknown
}

export interface ApiSuccessResponse<T> {
  success: true
  message: string
  error: null
  data: T | null
}

export interface PaginatedMeta {
  total_count: number
  page: number
  limit: number
  total: number
  total_pages: number
  has_next: boolean
  has_previous: boolean
}

export interface CategoryData {
  id: string
  category_name: string
  name: string
  title: string
  description?: string | null
  status: 'active' | 'inactive'
  created_date: string
}

export interface CategoryListData extends PaginatedMeta {
  categories: CategoryData[]
  items: CategoryData[]
}

export interface NoteListData extends PaginatedMeta {
  notes: NoteData[]
}

export interface NoteData {
  id: string
  title: string
  description?: string | null
}

export interface CreateNoteRequest {
  title: string
  description?: string | null
}

export interface UpdateNoteRequest {
  title?: string
  description?: string | null
}

export interface TokenPairData {
  access_token: string
  refresh_token: string
  token_type: 'bearer'
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuditLogData {
  id: string
  timestamp?: string | null
  action?: string | null
  action_type?: string | null
  user?: string | null
  status?: string | null
  title?: string | null
}

export interface AuditLogListData extends PaginatedMeta {
  logs: AuditLogData[]
  items: AuditLogData[]
}

export interface UserData {
  id: string
  email: string
  first_name?: string | null
  last_name?: string | null
  phone_number?: string | null
  bio?: string | null
  name?: string | null
  role?: string | null
  status?: 'active' | 'invited' | 'inactive'
  last_active?: string | null
}

export interface UserListData extends PaginatedMeta {
  users: UserData[]
  items: UserData[]
}

export interface CreateUserRequest {
  email: string
  role: 'Admin' | 'User'
}

export interface ActivityTypeData {
  id: string
  activity_name: string
  name: string
  title: string
  color: string
  description?: string | null
  email_subject_or_audience_notes?: string | null
  category?: string | null
  phone?: string | null
  avatar?: string | null
  address?: string | null
  company?: string | null
  link?: string | null
  profile?: string | null
  password?: string | null
}

export interface SocialPostData {
  id: string
  title: string
  content?: string | null
  event_date?: string | null
  image_url?: string | null
}

export interface CreateSocialPostRequest {
  title: string
  content: string
  event_date: string
  image_url: string
}

export interface UpdateSocialPostRequest {
  title?: string
  content?: string
  event_date?: string
  image_url?: string
}

export interface EventData {
  id: string
  title: string
  subtitle?: string | null
  start_date: string
  end_date: string
  description?: string | null
  campaign_code?: string | null
  cost?: number | null
}

export interface EventListData extends PaginatedMeta {
  events: EventData[]
  items: EventData[]
}

export interface CalendarFeedItemData {
  id: string
  item_type: string
  title: string
  name: string
  start_date: string
  end_date: string
  description?: string | null
}

export interface CalendarListData extends PaginatedMeta {
  view: 'feed'
  events: CalendarFeedItemData[]
  items: CalendarFeedItemData[]
}

export interface HistoricalActivityData {
  id: string
  name: string
  date: string
  financial_metric: string
  description?: string | null
  event_subtitle?: string | null
}

export interface HistoricalCalendarListData extends PaginatedMeta {
  view: 'historical'
  activities: HistoricalActivityData[]
  items: HistoricalActivityData[]
}

export type CalendarResponseData = CalendarListData | HistoricalCalendarListData

export interface CreateEventRequest {
  title: string
  start_date: string
  end_date: string
  description: string
  campaign_code: string
  cost: number | string
}

export interface UpdateEventRequest {
  title?: string
  start_date?: string
  end_date?: string
  description?: string
  campaign_code?: string
  cost?: number | string
}

export interface HolidayData {
  id: string
  holiday_name: string
  start_date: string
  end_date: string
  status?: 'active' | 'inactive'
}

export interface HolidayListData extends PaginatedMeta {
  holidays: HolidayData[]
  items: HolidayData[]
}

export interface CreateHolidayRequest {
  holiday_name: string
  start_date: string
  end_date: string
}

export interface UpdateHolidayRequest {
  holiday_name?: string
  start_date?: string
  end_date?: string
}

export interface ActivityData {
  id: string
  activity_name?: string | null
  activity_type?: string | null
  title?: string | null
  description?: string | null
  end_date?: string | null
  status?: 'active' | 'inactive'
}

export interface ActivityListData extends PaginatedMeta {
  activities: ActivityData[]
  items: ActivityData[]
}

export interface CreateActivityRequest {
  activity_name: string
  activity_type: string
  description: string
  end_date: string
}

export interface CreateCategoryRequest {
  category_name: string
  description?: string
}

export interface UpdateActivityRequest {
  activity_name?: string
  activity_type?: string
  notes?: string
  name?: string
  date_range?: string
  description?: string
  title?: string
  date?: string
  event_title?: string
}

export interface CreateActivityTypeRequest {
  activity_name: string
  description: string
  email_subject_or_audience_notes: string
  color: string
  category: string
}

export interface UpdateProfileRequest {
  first_name: string
  last_name: string
  email: string
  phone_number?: string | null
  bio?: string | null
}

export interface PatchProfilePasswordRequest {
  current_password: string
  new_password: string
  confirm_password: string
}

export interface InviteTeamMemberRequest {
  first_name: string
  last_name: string
  email: string
  phone_number: string
  role: ('Admin' | 'User')[]
  bio: string
  terms_accepted: boolean
}