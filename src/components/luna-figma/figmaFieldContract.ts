/** luna-spec-codegen: owned-layout */
// Figma field → API field bindings resolved from the live API contract.
// Request bodies use apiField names only; figmaField is the form-state key.

export type FigmaFieldValue = string | boolean;
export type FigmaFieldValues = Record<string, FigmaFieldValue | undefined>;

export interface FigmaFieldBinding {
  readonly figmaField: string;
  readonly apiField: string;
  readonly nodeId: string;
  readonly kind: string;
  readonly required: boolean;
  readonly resolution: string;
  readonly minLength?: number;
  readonly maxLength?: number;
  readonly pattern?: string;
  readonly format?: string;
}

export interface FigmaOperation {
  readonly method: string;
  readonly path: string;
  readonly role: "write" | "read";
  readonly fields: readonly FigmaFieldBinding[];
  readonly unboundRequired: readonly string[];
  readonly responseUnwrap: string | null;
  readonly submitNodeId: string | null;
}

/** Screen frame id → contract operations its form uses. */
export const FIGMA_OPERATIONS: Readonly<Record<string, readonly FigmaOperation[]>> = {
  "5329:12027": [
    {
      method: "PUT",
      path: "/api/v1/marketing-team-member/profile",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5335:4291",
      unboundRequired: [],
      fields: [
        {
          figmaField: "first-name",
          apiField: "first_name",
          nodeId: "5335:4269",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 50,
        },
        {
          figmaField: "last-name",
          apiField: "last_name",
          nodeId: "5337:4265",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 50,
        },
        {
          figmaField: "email-address",
          apiField: "email",
          nodeId: "5335:4273",
          kind: "email",
          required: true,
          resolution: "ticket",
          format: "email",
        },
        {
          figmaField: "phone-number",
          apiField: "phone_number",
          nodeId: "5337:4271",
          kind: "tel",
          required: false,
          resolution: "ticket",
          maxLength: 30,
        },
        {
          figmaField: "bio",
          apiField: "bio",
          nodeId: "5335:4286",
          kind: "textarea",
          required: false,
          resolution: "ticket",
          maxLength: 500,
        },
      ],
    },
    {
      method: "PATCH",
      path: "/api/v1/marketing-team-member/profile/password",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: null,
      unboundRequired: [],
      fields: [
        {
          figmaField: "current-password",
          apiField: "current_password",
          nodeId: "5337:4286",
          kind: "password",
          required: true,
          resolution: "ticket",
          minLength: 8,
        },
        {
          figmaField: "new-password",
          apiField: "new_password",
          nodeId: "5337:4290",
          kind: "password",
          required: true,
          resolution: "ticket",
          minLength: 8,
          pattern: "(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,}",
        },
        {
          figmaField: "confirm-password",
          apiField: "confirm_password",
          nodeId: "5337:4295",
          kind: "password",
          required: true,
          resolution: "ticket",
          minLength: 8,
        },
      ],
    },
  ],
  "5359:17278": [
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/categories",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5449:19302",
      unboundRequired: [],
      fields: [
        {
          figmaField: "title",
          apiField: "category_name",
          nodeId: "5449:19250",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "5449:19260",
          kind: "text",
          required: false,
          resolution: "ticket",
          maxLength: 255,
        },
      ],
    },
  ],
  "5217:16193": [
    {
      method: "GET",
      path: "/api/v1/marketing-team-member/activities",
      role: "read",
      responseUnwrap: "data",
      submitNodeId: null,
      unboundRequired: [],
      fields: [],
    },
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/activities",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5217:17070",
      unboundRequired: [],
      fields: [
        {
          figmaField: "activity-name",
          apiField: "activity_name",
          nodeId: "activity-name",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 100,
        },
        {
          figmaField: "activity-type",
          apiField: "activity_type",
          nodeId: "5217:17063",
          kind: "text",
          required: true,
          resolution: "ticket",
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "activity-description",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 500,
        },
        {
          figmaField: "end-date",
          apiField: "end_date",
          nodeId: "activity-end-date",
          kind: "date",
          required: true,
          resolution: "ticket",
          pattern: "^\\d{4}-\\d{2}-\\d{2}$",
        },
      ],
    },
  ],
  "5549:55512": [
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/calendar/notes",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5549:56170",
      unboundRequired: [],
      fields: [
        {
          figmaField: "title",
          apiField: "title",
          nodeId: "5549:56118",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "5549:56123",
          kind: "textarea",
          required: false,
          resolution: "ticket",
          maxLength: 500,
        },
      ],
    },
    {
      method: "PUT",
      path: "/api/v1/marketing-team-member/calendar/notes/{id}",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5549:56170",
      unboundRequired: [],
      fields: [
        {
          figmaField: "title",
          apiField: "title",
          nodeId: "5549:56118",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "5549:56123",
          kind: "textarea",
          required: false,
          resolution: "ticket",
          maxLength: 500,
        },
      ],
    },
  ],
  "5602:71490": [
    {
      "fields": [],
      "method": "GET",
      "path": "/api/v1/marketing-team-member/events",
      "responseUnwrap": null,
      "role": "read",
      "submitNodeId": null,
      "unboundRequired": []
    },
    {
      "fields": [],
      "method": "GET",
      "path": "/api/v1/marketing-team-member/calendar",
      "responseUnwrap": null,
      "role": "read",
      "submitNodeId": null,
      "unboundRequired": []
    }
  ],
  "5621:28800": [
    {
      "fields": [],
      "method": "GET",
      "path": "/api/v1/marketing-team-member/holidays",
      "responseUnwrap": "data",
      "role": "read",
      "submitNodeId": null,
      "unboundRequired": []
    },
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/holidays",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5621:29045",
      unboundRequired: [],
      fields: [
        {
          figmaField: "holiday-name",
          apiField: "holiday_name",
          nodeId: "5621:29026",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "start-date",
          apiField: "start_date",
          nodeId: "5621:29031",
          kind: "date",
          required: true,
          resolution: "ticket",
          pattern: "^\\d{4}-\\d{2}-\\d{2}$",
        },
        {
          figmaField: "end-date",
          apiField: "end_date",
          nodeId: "5621:29037",
          kind: "date",
          required: true,
          resolution: "ticket",
          pattern: "^\\d{4}-\\d{2}-\\d{2}$",
        },
      ],
    }
  ],
  "5329:12027": [
    {
      method: "PUT",
      path: "/api/v1/marketing-team-member/profile",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5335:4291",
      unboundRequired: [],
      fields: [
        {
          figmaField: "first-name",
          apiField: "first_name",
          nodeId: "5335:4269",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 50,
        },
        {
          figmaField: "last-name",
          apiField: "last_name",
          nodeId: "5337:4265",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 50,
        },
        {
          figmaField: "email-address",
          apiField: "email",
          nodeId: "5335:4273",
          kind: "email",
          required: true,
          resolution: "ticket",
          format: "email",
        },
        {
          figmaField: "phone-number",
          apiField: "phone_number",
          nodeId: "5337:4271",
          kind: "tel",
          required: false,
          resolution: "ticket",
          maxLength: 30,
        },
        {
          figmaField: "bio",
          apiField: "bio",
          nodeId: "5335:4286",
          kind: "textarea",
          required: false,
          resolution: "ticket",
          maxLength: 500,
        },
      ],
    },
    {
      method: "PATCH",
      path: "/api/v1/marketing-team-member/profile/password",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: null,
      unboundRequired: [],
      fields: [
        {
          figmaField: "current-password",
          apiField: "current_password",
          nodeId: "5337:4286",
          kind: "password",
          required: true,
          resolution: "ticket",
          minLength: 8,
        },
        {
          figmaField: "new-password",
          apiField: "new_password",
          nodeId: "5337:4290",
          kind: "password",
          required: true,
          resolution: "ticket",
          minLength: 8,
          pattern: "(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,}",
        },
        {
          figmaField: "confirm-password",
          apiField: "confirm_password",
          nodeId: "5337:4295",
          kind: "password",
          required: true,
          resolution: "ticket",
          minLength: 8,
        },
      ],
    },
  ],
  "5359:17278": [
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/categories",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5449:19302",
      unboundRequired: [],
      fields: [
        {
          figmaField: "title",
          apiField: "category_name",
          nodeId: "5449:19250",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "5449:19260",
          kind: "text",
          required: false,
          resolution: "ticket",
          maxLength: 255,
        },
      ],
    },
  ],
  "5217:16193": [
    {
      method: "GET",
      path: "/api/v1/marketing-team-member/activities",
      role: "read",
      responseUnwrap: "data",
      submitNodeId: null,
      unboundRequired: [],
      fields: [],
    },
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/activities",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5217:17070",
      unboundRequired: [],
      fields: [
        {
          figmaField: "activity-name",
          apiField: "activity_name",
          nodeId: "activity-name",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 100,
        },
        {
          figmaField: "activity-type",
          apiField: "activity_type",
          nodeId: "5217:17063",
          kind: "text",
          required: true,
          resolution: "ticket",
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "activity-description",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 500,
        },
        {
          figmaField: "end-date",
          apiField: "end_date",
          nodeId: "activity-end-date",
          kind: "date",
          required: true,
          resolution: "ticket",
          pattern: "^\\d{4}-\\d{2}-\\d{2}$",
        },
      ],
    },
  ],
  "5549:55512": [
    {
      method: "POST",
      path: "/api/v1/marketing-team-member/calendar/notes",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5549:56170",
      unboundRequired: [],
      fields: [
        {
          figmaField: "title",
          apiField: "title",
          nodeId: "5549:56118",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "5549:56123",
          kind: "textarea",
          required: false,
          resolution: "ticket",
          maxLength: 500,
        },
      ],
    },
    {
      method: "PUT",
      path: "/api/v1/marketing-team-member/calendar/notes/{id}",
      role: "write",
      responseUnwrap: "data",
      submitNodeId: "5549:56170",
      unboundRequired: [],
      fields: [
        {
          figmaField: "title",
          apiField: "title",
          nodeId: "5549:56118",
          kind: "text",
          required: true,
          resolution: "ticket",
          minLength: 1,
          maxLength: 120,
        },
        {
          figmaField: "description",
          apiField: "description",
          nodeId: "5549:56123",
          kind: "textarea",
          required: false,
          resolution: "ticket",
          maxLength: 500,
        },
      ],
    },
  ],
};

/** Figma fields no contract operation accepts: keep them local UI state, never send them. */
export const UNRESOLVED_FIGMA_FIELDS: Readonly<Record<string, readonly string[]>> = {
  "5329:12027": [],
  "5329:12177": [
    "date-range",
    "user",
    "action-type"
  ],
  "5359:17106": [
    "filter-activities"
  ],
  "5359:17278": [
    "icon",
    "filter-categories"
  ],
  "5359:17424": [
    "role-filter",
    "status-filter",
    "search-users"
  ],
  "5449:18415": [
    "icon",
    "category",
    "filter-activities"
  ],
  "5449:19126": [
    "filter-categories"
  ],
  "5449:19395": [
    "role",
    "role-filter",
    "status-filter",
    "search-users"
  ],
  "5621:28270": [
    "search-users"
  ],
  "5621:28800": [
    "search-users"
  ]
};

export function figmaOperations(frameId: string): readonly FigmaOperation[] {
  return FIGMA_OPERATIONS[frameId] ?? [];
}

/** Every write a screen's forms can submit. */
export function figmaWriteOperations(frameId: string): readonly FigmaOperation[] {
  return figmaOperations(frameId).filter((op) => op.role === "write");
}

/** The operation a screen's form submits (the one with a resolved submit control first). */
export function figmaWriteOperation(frameId: string): FigmaOperation | undefined {
  const writes = figmaWriteOperations(frameId);
  return writes.find((op) => op.submitNodeId !== null) ?? writes[0];
}

/** The operation whose response initialises a screen's form values. */
export function figmaReadOperation(frameId: string): FigmaOperation | undefined {
  return figmaOperations(frameId).find((op) => op.role === "read");
}

/** Every read a screen loads: form initial values and display bindings (figmaDisplay.ts). */
export function figmaReadOperations(frameId: string): readonly FigmaOperation[] {
  return figmaOperations(frameId).filter((op) => op.role === "read");
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

/** Request body keyed by API field names. Fields without a contract binding are never sent. */
export function requestBodyFor(
  op: FigmaOperation,
  values: FigmaFieldValues,
): Record<string, string | boolean> {
  const body: Record<string, string | boolean> = {};
  for (const field of op.fields) {
    const value = values[field.figmaField];
    if (typeof value === "boolean") {
      body[field.apiField] = value;
      continue;
    }
    if (value === undefined || (value.trim() === "" && !field.required)) {
      continue;
    }
    body[field.apiField] = value;
  }
  return body;
}

/** Form values keyed by Figma field, read from a response (envelope unwrapped). */
export function valuesFromResponse(op: FigmaOperation, payload: unknown): FigmaFieldValues {
  const outer = asRecord(payload);
  const record = (op.responseUnwrap && outer ? asRecord(outer[op.responseUnwrap]) : null) ?? outer;
  const values: FigmaFieldValues = {};
  if (!record) {
    return values;
  }
  for (const field of op.fields) {
    const value = record[field.apiField];
    if (typeof value === "boolean") {
      values[field.figmaField] = value;
    } else if (typeof value === "string" || typeof value === "number") {
      values[field.figmaField] = String(value);
    } else if (value === null) {
      values[field.figmaField] = "";
    }
  }
  return values;
}

/** Checks the request schema states (required, length, pattern, email format). */
export function validateValues(
  op: FigmaOperation,
  values: FigmaFieldValues,
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of op.fields) {
    const value = values[field.figmaField];
    if (typeof value === "boolean" || field.kind === "checkbox" || field.kind === "switch") {
      continue;
    }
    const text = (value ?? "").trim();
    if (!text) {
      if (field.required) {
        errors[field.figmaField] = "This field is required.";
      }
      continue;
    }
    if (field.minLength !== undefined && text.length < field.minLength) {
      errors[field.figmaField] = `Use at least ${field.minLength} characters.`;
    } else if (field.maxLength !== undefined && text.length > field.maxLength) {
      errors[field.figmaField] = `Use at most ${field.maxLength} characters.`;
    } else if (field.format === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
      errors[field.figmaField] = "Enter a valid email address.";
    } else if (field.pattern !== undefined) {
      try {
        if (!new RegExp(field.pattern).test(text)) {
          errors[field.figmaField] = "This value is not in the expected format.";
        }
      } catch {
        // A server-side pattern JavaScript cannot compile is left to the server.
      }
    }
  }
  return errors;
}

function messageText(value: unknown): string | null {
  if (typeof value === "string") {
    return value;
  }
  if (Array.isArray(value)) {
    const parts = value.filter((part): part is string => typeof part === "string");
    return parts.length > 0 ? parts.join(" ") : null;
  }
  const record = asRecord(value);
  if (record) {
    return messageText(record.message ?? Object.values(record));
  }
  return null;
}

/** Server validation errors mapped from API field names onto Figma fields. */
export function fieldErrorsFromResponse(
  op: FigmaOperation,
  body: unknown,
): Record<string, string> {
  const errors: Record<string, string> = {};
  const byApi = new Map(op.fields.map((field) => [field.apiField, field.figmaField]));
  const record = asRecord(body);
  const errorObj = asRecord(record?.error);
  const raw =
    errorObj?.details ??
    record?.detail ??
    record?.errors ??
    record?.details ??
    record?.message;
  const assign = (apiField: unknown, message: unknown): void => {
    const key = typeof apiField === "string" ? apiField.replace(/^\/?body\/?/, "").split(".").pop() : undefined;
    const figmaField = key ? byApi.get(key) : undefined;
    const text = messageText(message);
    if (figmaField && text && !errors[figmaField]) {
      errors[figmaField] = text;
    }
  };
  const entries = Array.isArray(raw) ? raw : raw !== undefined ? [raw] : [];
  for (const entry of entries) {
    const item = asRecord(entry);
    if (item && !("message" in item) && !("field" in item) && !("property" in item) && !("loc" in item)) {
      for (const [key, value] of Object.entries(item)) {
        assign(key, value);
      }
      continue;
    }
    if (item) {
      const loc = Array.isArray(item.loc) ? item.loc[item.loc.length - 1] : undefined;
      assign(item.field ?? item.property ?? item.path ?? loc, item.message ?? item.constraints ?? item.msg);
      continue;
    }
    if (typeof entry === "string") {
      const apiField = op.fields
        .map((field) => field.apiField)
        .find((name) => entry === name || entry.startsWith(`${name} `));
      assign(apiField, entry);
    }
  }
  const code = typeof errorObj?.code === "string" ? errorObj.code : "";
  if ((code === "EMAIL_ALREADY_EXISTS" || code === "DUPLICATE_EMAIL") && byApi.has("email") && !errors[byApi.get("email")!]) {
    errors[byApi.get("email")!] = messageText(record?.message) ?? "Email already exists.";
  }
  if (
    (code === "DUPLICATE_NAME" || code === "CATEGORY_ALREADY_EXISTS" || code === "CATEGORY_NAME_EXISTS") &&
    byApi.has("category_name") &&
    !errors[byApi.get("category_name")!]
  ) {
    errors[byApi.get("category_name")!] = messageText(record?.message) ?? "A category with this name already exists.";
  }
  if (
    (code === "DUPLICATE_NAME" || code === "ACTIVITY_ALREADY_EXISTS" || code === "ACTIVITY_NAME_EXISTS") &&
    byApi.has("activity_name") &&
    !errors[byApi.get("activity_name")!]
  ) {
    errors[byApi.get("activity_name")!] = messageText(record?.message) ?? "An activity with this name already exists.";
  }
  return errors;
}
