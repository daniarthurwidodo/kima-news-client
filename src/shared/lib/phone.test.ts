import { formatPhone, telUrl, whatsAppUrl } from "./phone";

describe("phone", () => {
  it("shows the local format in groups of four", () => {
    expect(formatPhone("+6281234567890")).toBe("0812-3456-7890");
  });

  it("dials the stored number", () => {
    expect(telUrl("+6281234567890")).toBe("tel:+6281234567890");
  });

  it("opens WhatsApp without the plus sign", () => {
    expect(whatsAppUrl("+6281234567890")).toBe("https://wa.me/6281234567890");
  });
});
