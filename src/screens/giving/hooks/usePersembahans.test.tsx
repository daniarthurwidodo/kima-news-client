import { renderHook, waitFor } from "@testing-library/react-native";
import { fetchPersembahans } from "../data/persembahanApi";
import { usePersembahans } from "./usePersembahans";

jest.mock("../data/persembahanApi", () => ({ fetchPersembahans: jest.fn() }));
jest.mock("@/shared/lib/logger", () => ({ logger: { warn: jest.fn() } }));

const ITEM = {
  id: "1", jenis: "Persepuluhan", pic: { name: "Sari", mobileNumber: "+6281234567890" }, accountNumber: "1234567890",
  bankName: "BCA", accountHolder: "GKI Kima", sortOrder: 1,
};

describe("usePersembahans", () => {
  it("loads the list once", async () => {
    jest.mocked(fetchPersembahans).mockResolvedValue([ITEM]);

    const { result } = await renderHook(() => usePersembahans());

    await waitFor(() => expect(result.current.data).toEqual([ITEM]));
    expect(fetchPersembahans).toHaveBeenCalledTimes(1);
  });
});
