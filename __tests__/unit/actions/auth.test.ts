import { User } from "@/lib/types";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  Mock,
  test,
  vi,
} from "vitest";
import { auth } from " ../../../lib/actions/auth";

describe("Testing action auth", () => {
  const mockUrl = "http://test-api.local";
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockClear();
    process.env.NEXT_PUBLIC_API_URL = mockUrl;
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
  test("Return data", async () => {
    const mockUser: User = {
      id: "123",
      email: "test@example.com",
      username: "John",
      online: true,
      password: "123456",
    };
    const mockResponse = new Response(JSON.stringify({ data: mockUser }), {
      status: 200,
    });
    vi.spyOn(global, "fetch").mockResolvedValue(mockResponse);
    const result = await auth("client");
    expect(result.data).toEqual(mockUser);
    expect(result.error).toBeUndefined();
    const expectedUrl = `${mockUrl}/user/auth`;
    expect(fetch).toHaveBeenCalledWith(expect.any(Request));

    const callArgs = (fetch as Mock).mock.calls[0];
    const request = callArgs[0] as Request;

    expect(request.url).toBe(expectedUrl);
    expect(request.method).toBe("GET");
    expect(request.credentials).toBe("include");
    expect(request.cache).toBe("force-cache");
  });
  test("Return data type server", async () => {
    const mockUser: User = {
      id: "123",
      email: "test@example.com",
      username: "John",
      online: true,
      password: "123456",
    };
    const mockResponse = new Response(JSON.stringify({ data: mockUser }), {
      status: 200,
    });
    vi.spyOn(global, "fetch").mockResolvedValue(mockResponse);
    const result = await auth("server");
    expect(result.data).toEqual(mockUser);
    expect(result.error).toBeUndefined();
    const expectedUrl = `${mockUrl}/user/auth`;
    expect(fetch).toHaveBeenCalledWith(expect.any(Request));

    const callArgs = (fetch as Mock).mock.calls[0];
    const request = callArgs[0] as Request;
    console.log(request.headers);
    expect(request.headers.get("Cookie")).toBeDefined();
    expect(request.url).toBe(expectedUrl);
    expect(request.method).toBe("GET");
    expect(request.cache).toBe("force-cache");
  });
  test("Return error if user not auth ", async () => {
    const error: string = "Is not auth";
    const mockResponse = new Response(JSON.stringify({ error: error }), {
      status: 403,
    });
    vi.spyOn(global, "fetch").mockResolvedValue(mockResponse);
    const data = await auth("client");
    const expectedUrl = `${mockUrl}/user/auth`;
    expect(fetch).toHaveBeenCalledWith(expect.any(Request));
    const fetchCalls = (fetch as Mock).mock.calls[0];
    const request = fetchCalls[0] as Request;

    expect(request.credentials).toBe("include");
    expect(request.url).toBe(expectedUrl);
    expect(request.method).toBe("GET");
    expect(request.cache).toBe("force-cache");
    expect(data).toHaveProperty("error");
  });
  test("Return error if user not auth type server ", async () => {
    const error: string = "Is not auth";
    const mockResponse = new Response(JSON.stringify({ error: error }), {
      status: 403,
    });
    vi.spyOn(global, "fetch").mockResolvedValue(mockResponse);
    const data = await auth("client");
    const expectedUrl = `${mockUrl}/user/auth`;
    expect(fetch).toHaveBeenCalledWith(expect.any(Request));

    const fetchCalls = (fetch as Mock).mock.calls[0];
    const request = fetchCalls[0] as Request;
    expect(request.headers.get("Cookie")).toBeDefined();
    expect(request.url).toBe(expectedUrl);
    expect(request.method).toBe("GET");
    expect(request.cache).toBe("force-cache");
    expect(data).toHaveProperty("error");
  });
});
