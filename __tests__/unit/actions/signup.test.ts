import { signup } from "../../../lib/actions/signup";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  Mock,
  test,
  vi,
} from "vitest";

describe("Testing action signup", () => {
  const mockUrl = "http://test-api.local";
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockClear();
    process.env.NEXT_PUBLIC_API_URL = mockUrl;
  });
  test("Success signup", async () => {
    const responseMock = new Response(
      JSON.stringify({ message: "Success signup" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "John");
    formData.set("password", "123456");
    formData.set("email", "lemondzavadavid265@gmail.com");
    const state = { data: { username: "", email: "", password: "" } };
    const signUpResult = await signup(state, formData);
    expect(signUpResult.success).toBeTruthy();

    const fetchArgUrl = `${mockUrl}/user/signup`;
    const callsFetch = (fetch as Mock).mock.calls[0];
    const request = callsFetch[1];
    const requestUrl = callsFetch[0];

    expect(requestUrl).toBe(fetchArgUrl);
    expect(request.method).toBe("POST");
    expect(request.credentials).toBe("include");
  });
  test("True username check", async () => {
    const responseMock = new Response(
      JSON.stringify({ message: "Success signup" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "");
    formData.set("password", "123456");
    formData.set("email", "lemondzavadavid265@gmail.com");
    const state = { data: { username: "", email: "", password: "" } };
    const signUpResult = await signup(state, formData);
    expect(signUpResult.success).toBeFalsy();
    expect(signUpResult.errorType).toBe(0);
  });
  test("True email check format", async () => {
    const responseMock = new Response(
      JSON.stringify({ message: "Success signup" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "John");
    formData.set("password", "123456");
    formData.set("email", "lemondzavadavid265com");
    const state = { data: { username: "", email: "", password: "" } };
    const signUpResult = await signup(state, formData);
    expect(signUpResult.success).toBeFalsy();
    expect(signUpResult.errorType).toBe(3);
  });
  test("True password check ", async () => {
    const responseMock = new Response(
      JSON.stringify({ message: "Success signup" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "John");
    formData.set("password", "");
    formData.set("email", "lemondzavadavid265@gmail.com");
    const state = { data: { username: "", email: "", password: "" } };
    const signUpResult = await signup(state, formData);
    expect(signUpResult.success).toBeFalsy();
    expect(signUpResult.errorType).toBe(2);
  });
  test("True password check length", async () => {
    const responseMock = new Response(
      JSON.stringify({ message: "Success signup" }),
      { status: 200 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "John");
    formData.set("password", "1234");
    formData.set("email", "lemondzavadavid265@gmail.com");
    const state = { data: { username: "", email: "", password: "" } };
    const signUpResult = await signup(state, formData);
    expect(signUpResult.success).toBeFalsy();
    expect(signUpResult.errorType).toBe(4);
  });
  test("Email is used", async () => {
    const responseMock = new Response(
      JSON.stringify({ error: "Email is used" }),
      { status: 409 },
    );
    vi.spyOn(global, "fetch").mockResolvedValue(responseMock);
    const formData = new FormData();
    formData.set("username", "John");
    formData.set("password", "123456");
    formData.set("email", "lemondzavadavid265@gmail.com");
    const state = { data: { username: "", email: "", password: "" } };
    const signUpResult = await signup(state, formData);
    expect(signUpResult.success).toBeFalsy();
    expect(signUpResult.errorType).toBe(7);

    const fetchArgUrl = `${mockUrl}/user/signup`;
    const callsFetch = (fetch as Mock).mock.calls[0];
    const request = callsFetch[1];
    const requestUrl = callsFetch[0];

    expect(requestUrl).toBe(fetchArgUrl);
    expect(request.method).toBe("POST");
    expect(request.credentials).toBe("include");
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });
});
