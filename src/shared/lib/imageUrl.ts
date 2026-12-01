import { CMS_URL } from "@/shared/config";

// Local uploads are paths on the CMS host; Vercel Blob images are already full URLs.
export function resolveImageUrl(url: string): string {
  return url.startsWith("/") ? `${CMS_URL}${url}` : url;
}
