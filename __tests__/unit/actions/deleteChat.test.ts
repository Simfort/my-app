import { deleteChat } from "../../../lib/actions/deleteChat";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  Mock,
  test,
  vi,
} from "vitest";

describe("Testing deleteChat actions", () => {
  const mockUrl = "http://test-api.local";
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockClear();
    process.env.NEXT_PUBLIC_API_URL = mockUrl;
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
  test("Success deleted chat", async () => {
    const chatId = "123456";
    const response = new Response(
      JSON.stringify({ message: "Success deleted", chatId }),
      { status: 200 },
    );

    vi.spyOn(global, "fetch").mockResolvedValue(response);
    const chat = await deleteChat(chatId);
    const fetchCalls = (fetch as Mock).mock.calls[0];
    const mockApiUrl = `${mockUrl}/chat/${chatId}`;
    const fetchUrl = fetchCalls[0];
    const fetchArgs = fetchCalls[1] as Request;
    expect(fetchUrl).toBe(mockApiUrl);
    expect(fetchArgs.method).toBe("DELETE");
    expect(chat).toEqual({ message: "Success deleted", chatId });
  });
  test("Failed if chat is undefined", async () => {
    const chatId = "123456";
    const response = new Response(
      JSON.stringify({ error: "Chat id is undefined" }),
      { status: 400 },
    );

    vi.spyOn(global, "fetch").mockResolvedValue(response);
    const chat = await deleteChat(chatId);
    const fetchCalls = (fetch as Mock).mock.calls[0];
    const mockApiUrl = `${mockUrl}/chat/${chatId}`;
    const fetchUrl = fetchCalls[0];
    const fetchArgs = fetchCalls[1] as Request;
    expect(fetchUrl).toBe(mockApiUrl);
    expect(fetchArgs.method).toBe("DELETE");

    expect(chat).toEqual({ error: "Chat id is undefined" });
  });
});
