/** Live OpenAPI marketing-team-member routes (exact path strings). */
export const marketingPaths = {
  categories: '/api/v1/marketing-team-member/categories',
  categoryById: (categoryId: string) =>
    `/api/v1/marketing-team-member/categories/${categoryId}`,
  notes: '/api/v1/marketing-team-member/notes',
  noteById: (noteId: string) => `/api/v1/marketing-team-member/notes/${noteId}`,
  auditLogs: '/api/v1/marketing-team-member/audit-logs',
  users: '/api/v1/marketing-team-member/users',
  invite: '/api/v1/marketing-team-member/invite',
  activities: '/api/v1/marketing-team-member/activities',
  activityById: (activityId: string) =>
    `/api/v1/marketing-team-member/activities/${activityId}`,
  activityTypes: '/api/v1/marketing-team-member/activity-types',
  socialPosts: '/api/v1/marketing-team-member/social-posts',
  socialPostById: (postId: string) =>
    `/api/v1/marketing-team-member/social-posts/${postId}`,
  events: '/api/v1/marketing-team-member/events',
  eventById: (eventId: string) =>
    `/api/v1/marketing-team-member/events/${eventId}`,
  holidays: '/api/v1/marketing-team-member/holidays',
  holidayById: (holidayId: string) =>
    `/api/v1/marketing-team-member/holidays/${holidayId}`,
  profile: '/api/v1/marketing-team-member/profile',
  profilePassword: '/api/v1/marketing-team-member/profile/password',
  calendar: '/api/v1/marketing-team-member/calendar',
  calendarNotes: '/api/v1/marketing-team-member/calendar/notes',
  calendarNoteById: (noteId: string) =>
    `/api/v1/marketing-team-member/calendar/notes/${noteId}`,
  filters: '/api/v1/marketing-team-member/filters',
} as const