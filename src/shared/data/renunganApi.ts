import { z } from "zod";
import { ApiError, getJson } from "@/shared/data/httpClient";
import { itemSchema, listSchema } from "@/shared/models/http";
import { Renungan, renunganSchema } from "@/shared/models/renungan";

const RENUNGAN_PATH = "/renungan";
const NOT_FOUND_STATUS = 404;

// "No renungan for that day" is a normal answer, not an error.
async function readRenungan(path: string): Promise<Renungan | null> {
  try {
    return (await getJson(path, itemSchema(renunganSchema))).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === NOT_FOUND_STATUS) return null;
    throw error;
  }
}

export function fetchTodayRenungan() {
  return readRenungan(`${RENUNGAN_PATH}/today`);
}

export function fetchRenungan(date: string) {
  return readRenungan(`${RENUNGAN_PATH}?date=${encodeURIComponent(date)}`);
}

export async function fetchRenunganDates(month: string): Promise<string[]> {
  const path = `${RENUNGAN_PATH}/dates?month=${encodeURIComponent(month)}`;
  return (await getJson(path, listSchema(z.string()))).data;
}
