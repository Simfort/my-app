import { putUser } from "../../../lib/actions/putUser";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  Mock,
  test,
  vi,
} from "vitest";

vi.mock("../../../lib/utils", async () => {
  const actual = await vi.importActual("../../../lib/utils");
  return {
    ...actual,
    toBase64: vi.fn(async () => "fake-base64-string"),
  };
});
describe("Testing action signup", () => {
  const mockUrl = "http://test-api.local";
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockClear();
    process.env.NEXT_PUBLIC_API_URL = mockUrl;
  });
  test("Success update user", async () => {
    const responseMock = new Response(
      JSON.stringify({ message: "Success signup" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "John");
    formData.set("image", new Blob());
    formData.set("email", "lemondzavadavid265@gmail.com");
    const state = { data: { username: "", email: "", password: "" } };

    const signUpResult = await putUser(state, formData);
    const mockApiUrl = `${mockUrl}/user/update`;
    const fetchCalls = (fetch as Mock).mock.calls[0];
    const fetchUrl = fetchCalls[0];
    const request = fetchCalls[1] as Request;

    expect(fetchUrl).toBe(mockApiUrl);
    expect(request.method).toBe("PUT");
    expect(request.credentials).toBe("include");
    expect(
      (request.headers as unknown as { "Content-Type": string })[
        "Content-Type"
      ],
    ).toBe("application/json");
    expect(signUpResult).toEqual({
      data: {
        username: expect.any(String),
        email: expect.any(String),
        image: expect.any(String),
      },
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });
});
