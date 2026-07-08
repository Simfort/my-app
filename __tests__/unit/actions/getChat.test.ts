import { getChat } from "../../../lib/actions/getChat";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  Mock,
  test,
  vi,
} from "vitest";

describe("Testing getChat", () => {
  const mockUrl = "http://test-api.local";
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockClear();
    process.env.NEXT_PUBLIC_API_URL = mockUrl;
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
  test("Success get chat", async () => {
    const response = new Response(
      JSON.stringify({ data: {}, yourId: "123456" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(response);
    const chatId = "12345";
    const chat = await getChat("12345", {
      name: "sessionToken",
      value: "123456",
    });

    const fetchCalls = (fetch as Mock).mock.calls[0];
    const mockApiUrl = `${mockUrl}/chat/${chatId}`;
    const fetchUrl = fetchCalls[0];
    const fetchArgs = fetchCalls[1] as Request;
    console.log(fetchCalls);
    expect(
      (fetchArgs.headers as unknown as { Cookie: string }).Cookie,
    ).toBeTruthy();
    expect(fetchUrl).toBe(mockApiUrl);
    expect(fetchArgs.cache).toBe("force-cache");
    expect(chat).toHaveProperty("data");
  });
  test("Chat is not defined", async () => {
    const response = new Response(
      JSON.stringify({ error: "Chat isn` found" }),
      { status: 404 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(response);
    const chatId = "12345";
    const chat = await getChat("12345", {
      name: "sessionToken",
      value: "123456",
    });

    const fetchCalls = (fetch as Mock).mock.calls[0];
    const mockApiUrl = `${mockUrl}/chat/${chatId}`;
    const fetchUrl = fetchCalls[0];
    const fetchArgs = fetchCalls[1] as Request;
    console.log(fetchCalls);
    expect(
      (fetchArgs.headers as unknown as { Cookie: string }).Cookie,
    ).toBeTruthy();
    expect(fetchUrl).toBe(mockApiUrl);
    expect(fetchArgs.cache).toBe("force-cache");
    expect(chat).toHaveProperty("error");
  });
});
