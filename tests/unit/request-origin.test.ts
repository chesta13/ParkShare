import { describe, expect, it } from "vitest";
import { isTrustedMutation } from "@/lib/request-origin";

const origin = "https://parkshare.example";

describe("cookie-authenticated mutations", () => {
  it.each([
    [{ origin }, true],
    [{ origin, "sec-fetch-site": "same-origin" }, true],
    [{ "sec-fetch-site": "same-origin" }, true],
    [{}, false],
    [{ origin: "null" }, false],
    [{ origin: "https://other.example", "sec-fetch-site": "same-origin" }, false],
    [{ origin, "sec-fetch-site": "cross-site" }, false],
    [{ origin, "sec-fetch-site": "same-site" }, false],
  ] as [Record<string, string>, boolean][])("validates %j", (headers, expected) => {
    expect(isTrustedMutation(new Headers(headers), origin)).toBe(expected);
  });
});
