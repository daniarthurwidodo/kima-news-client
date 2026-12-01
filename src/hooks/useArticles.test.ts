import { renderHook, waitFor } from "@testing-library/react-native";
import { fetchArticles } from "../data/articlesApi";
import { useArticles } from "./useArticles";

jest.mock("../data/articlesApi");

const ARTICLE = {
  id: "1",
  title: "Kima News launches",
  summary: "First headline.",
  publishedAt: "2026-12-01T09:00:00.000Z",
};

describe("useArticles", () => {
  it("loads articles", async () => {
    jest.mocked(fetchArticles).mockResolvedValue([ARTICLE]);

    const { result } = await renderHook(() => useArticles());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.articles).toEqual([ARTICLE]);
    expect(result.current.errorMessage).toBeNull();
  });

  it("exposes the error message when loading fails", async () => {
    jest.mocked(fetchArticles).mockRejectedValue(new Error("HTTP 500"));

    const { result } = await renderHook(() => useArticles());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.articles).toEqual([]);
    expect(result.current.errorMessage).toBe("HTTP 500");
  });
});
