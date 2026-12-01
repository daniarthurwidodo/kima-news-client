import { render, screen } from "@testing-library/react-native";
import { useArticles } from "../hooks/useArticles";
import { ArticleListScreen } from "./ArticleListScreen";

jest.mock("../hooks/useArticles");

const ARTICLE = {
  id: "1",
  title: "Kima News launches",
  summary: "First headline.",
  publishedAt: "2026-12-01T09:00:00.000Z",
};

function mockHookState(state: Partial<ReturnType<typeof useArticles>>) {
  jest.mocked(useArticles).mockReturnValue({ articles: [], isLoading: false, errorMessage: null, ...state });
}

describe("ArticleListScreen", () => {
  it("renders article titles", async () => {
    mockHookState({ articles: [ARTICLE] });
    await render(<ArticleListScreen />);
    expect(screen.getByText("Kima News launches")).toBeOnTheScreen();
  });

  it("renders the error message", async () => {
    mockHookState({ errorMessage: "HTTP 500" });
    await render(<ArticleListScreen />);
    expect(screen.getByText("HTTP 500")).toBeOnTheScreen();
  });

  it("renders the empty state", async () => {
    mockHookState({});
    await render(<ArticleListScreen />);
    expect(screen.getByText("No articles yet.")).toBeOnTheScreen();
  });
});
