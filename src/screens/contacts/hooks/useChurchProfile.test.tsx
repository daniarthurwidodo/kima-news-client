import { renderHook, waitFor } from "@testing-library/react-native";
import { fetchChurchProfile } from "@/screens/contacts/data/churchProfileApi";
import { useChurchProfile } from "./useChurchProfile";

jest.mock("@/screens/contacts/data/churchProfileApi", () => ({ fetchChurchProfile: jest.fn() }));

const PROFILE = {
  name: "Kima", logoUrl: null, address: null, mapsUrl: null, youtubeUrl: null, instagramUrl: null,
  facebookUrl: null, websiteUrl: null, whatsappNumber: null,
};

describe("useChurchProfile", () => {
  it("loads the profile", async () => {
    jest.mocked(fetchChurchProfile).mockResolvedValue(PROFILE);

    const { result } = await renderHook(() => useChurchProfile());

    await waitFor(() => expect(result.current.data).toEqual(PROFILE));
    expect(fetchChurchProfile).toHaveBeenCalledTimes(1);
  });
});
