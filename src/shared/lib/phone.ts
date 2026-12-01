// Numbers arrive from the CMS as +628… (see phoneSchema in kima-news-cms).
const COUNTRY_CODE = "+62";
const DISPLAY_GROUP = /\d{1,4}/g;
const NON_DIGITS = /\D/g;
const WHATSAPP_BASE_URL = "https://wa.me/";

export function formatPhone(phone: string): string {
  const local = phone.replace(COUNTRY_CODE, "0");
  return local.match(DISPLAY_GROUP)?.join("-") ?? local;
}

export function telUrl(phone: string): string {
  return `tel:${phone}`;
}

export function whatsAppUrl(phone: string): string {
  return `${WHATSAPP_BASE_URL}${phone.replace(NON_DIGITS, "")}`;
}
