import { z } from "zod";
import { API_BASE_URL } from "@/shared/config";
import { errorSchema } from "@/shared/models/http";

const ERROR_CODE = { INTERNAL: "INTERNAL_ERROR", INVALID_RESPONSE: "INVALID_RESPONSE" } as const;
const SERVER_ERROR_MESSAGE = "Terjadi kesalahan pada server";
const INVALID_RESPONSE_MESSAGE = "Data dari server tidak dikenali";

type ApiErrorInit = { status: number; code: string; message: string; fields?: Record<string, string> };

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fields?: Record<string, string>;

  constructor({ status, code, message, fields }: ApiErrorInit) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

async function readBody(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export class FeatureDisabledError extends ApiError {}

const FEATURE_DISABLED_CODE = "FEATURE_DISABLED";

function toApiError(status: number, body: unknown): ApiError {
  const parsed = errorSchema.safeParse(body);
  if (!parsed.success) return new ApiError({ status, code: ERROR_CODE.INTERNAL, message: SERVER_ERROR_MESSAGE });

  const ErrorType = parsed.data.error.code === FEATURE_DISABLED_CODE ? FeatureDisabledError : ApiError;
  return new ErrorType({ status, ...parsed.data.error });
}

async function request<Schema extends z.ZodType>(path: string, schema: Schema, init?: RequestInit): Promise<z.output<Schema>> {
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  const body = await readBody(response);
  if (!response.ok) throw toApiError(response.status, body);

  const parsed = schema.safeParse(body);
  if (parsed.success) return parsed.data;
  throw new ApiError({ status: response.status, code: ERROR_CODE.INVALID_RESPONSE, message: INVALID_RESPONSE_MESSAGE });
}

export function getJson<Schema extends z.ZodType>(path: string, schema: Schema) {
  return request(path, schema);
}

export function postJson<Schema extends z.ZodType>(path: string, body: unknown, schema: Schema) {
  return request(path, schema, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
