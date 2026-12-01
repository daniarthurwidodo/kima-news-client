import { fireEvent, screen } from "@testing-library/react-native";
import { usePrayerRequestForm } from "./hooks/usePrayerRequestForm";
import { renderWithFlags } from "@/shared/testing/renderWithFlags";
import { PrayerRequestScreen } from "./PrayerRequestScreen";

const mockBack = jest.fn();
const mockShowToast = jest.fn();
jest.mock("expo-router", () => ({
  useRouter: () => ({ back: mockBack, replace: jest.fn(), canGoBack: () => true }),
}));
jest.mock("@/shared/hooks/useToast", () => ({ useToast: () => mockShowToast }));
jest.mock("./hooks/usePrayerRequestForm", () => ({ usePrayerRequestForm: jest.fn() }));

const EMPTY_FORM = { judul: "", deskripsi: "", website: "" };

function mockForm(overrides: Partial<ReturnType<typeof usePrayerRequestForm>> = {}) {
  jest.mocked(usePrayerRequestForm).mockReturnValue({
    form: EMPTY_FORM,
    fieldErrors: {},
    submitErrorMessage: null,
    isSending: false,
    isUnavailable: false,
    updateField: jest.fn(),
    submit: jest.fn(async () => false),
    ...overrides,
  });
}

describe("PrayerRequestScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockForm();
  });

  it("shows the counter in the muted color while the deskripsi fits", async () => {
    mockForm({ form: { ...EMPTY_FORM, deskripsi: "a".repeat(1000) } });
    await renderWithFlags(PrayerRequestScreen);

    const counter = screen.getByText("1000/1000");
    expect(counter).toHaveProp("className", expect.stringContaining("text-muted-foreground"));
    expect(counter).not.toHaveProp("className", expect.stringContaining("text-destructive"));
  });

  it("turns the counter red over 1000", async () => {
    mockForm({ form: { ...EMPTY_FORM, deskripsi: "a".repeat(1001) } });
    await renderWithFlags(PrayerRequestScreen);

    expect(screen.getByText("1001/1000")).toHaveProp("className", expect.stringContaining("text-destructive"));
  });

  it("shows the anonymity note", async () => {
    await renderWithFlags(PrayerRequestScreen);
    expect(screen.getByText("Permohonan doa dikirim tanpa nama")).toBeOnTheScreen();
  });

  it("hides the honeypot from the layout and from screen readers", async () => {
    await renderWithFlags(PrayerRequestScreen);

    expect(screen.getByTestId("prayer-request-honeypot", { includeHiddenElements: true })).toHaveStyle({ display: "none" });
    expect(screen.queryByLabelText("Website")).toBeNull();
  });

  it("shows a thank-you toast and goes back after a successful send", async () => {
    const submit = jest.fn(async () => true);
    mockForm({ submit });
    await renderWithFlags(PrayerRequestScreen);

    await fireEvent.press(screen.getByRole("button", { name: "Kirim" }));

    expect(submit).toHaveBeenCalledTimes(1);
    expect(mockShowToast).toHaveBeenCalledWith("Terima kasih, permohonan doa sudah kami terima");
    expect(mockBack).toHaveBeenCalledTimes(1);
  });

  it("stays on the form after a failed send", async () => {
    mockForm({ submit: jest.fn(async () => false) });
    await renderWithFlags(PrayerRequestScreen);

    await fireEvent.press(screen.getByRole("button", { name: "Kirim" }));

    expect(mockShowToast).not.toHaveBeenCalled();
    expect(mockBack).not.toHaveBeenCalled();
  });

  it("disables the send button while sending", async () => {
    mockForm({ isSending: true });
    await renderWithFlags(PrayerRequestScreen);

    expect(screen.getByRole("button", { name: "Mengirim..." })).toBeDisabled();
  });

  it("shows the submit error inline", async () => {
    mockForm({ submitErrorMessage: "Terlalu banyak permohonan. Coba lagi nanti." });
    await renderWithFlags(PrayerRequestScreen);

    expect(screen.getByText("Terlalu banyak permohonan. Coba lagi nanti.")).toBeOnTheScreen();
  });

  it("shows the unavailable view when the feature is off", async () => {
    await renderWithFlags(PrayerRequestScreen, { prayer_request: false });

    expect(screen.getByText("Fitur ini sedang tidak tersedia")).toBeOnTheScreen();
    expect(screen.queryByRole("button", { name: "Kirim" })).toBeNull();
  });
});
