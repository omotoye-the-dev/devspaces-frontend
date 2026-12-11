import { AxiosError, AxiosHeaders } from "axios";
import { describe, expect, it } from "vitest";
import type { ResourceDetail } from "@/features/resources/types/resources.types";
import { canFallBackAfterError, getStoredDownloadUrl } from "./resourceDownload";

function axiosErrorWithStatus(status?: number): AxiosError {
  const config = { headers: new AxiosHeaders() };
  const response =
    status === undefined ? undefined : { status, statusText: "", headers: {}, config, data: null };
  return new AxiosError("request failed", undefined, config, null, response);
}

const resource = {
  id: "r1",
  fileDetails: { fileUrl: "https://cdn.example/r1.pdf" },
  parts: [
    { partId: "p1", downloadUrl: "https://cdn.example/p1.pdf" },
    { partId: "p2", downloadUrl: null, contentUrl: "https://example.com/p2" },
  ],
} as unknown as ResourceDetail;

describe("getStoredDownloadUrl", () => {
  it("uses the resource file for a whole-resource download", () => {
    expect(getStoredDownloadUrl(resource)).toBe("https://cdn.example/r1.pdf");
  });

  it("uses the part's download URL for a part download", () => {
    expect(getStoredDownloadUrl(resource, "p1")).toBe("https://cdn.example/p1.pdf");
  });

  it("returns null when the part has no file", () => {
    expect(getStoredDownloadUrl(resource, "p2")).toBeNull();
    expect(getStoredDownloadUrl(resource, "missing")).toBeNull();
  });
});

describe("canFallBackAfterError", () => {
  it("refuses to fall back when access is denied", () => {
    expect(canFallBackAfterError(axiosErrorWithStatus(401))).toBe(false);
    expect(canFallBackAfterError(axiosErrorWithStatus(403))).toBe(false);
  });

  it("falls back on server and network failures", () => {
    expect(canFallBackAfterError(axiosErrorWithStatus(500))).toBe(true);
    expect(canFallBackAfterError(axiosErrorWithStatus(undefined))).toBe(true);
    expect(canFallBackAfterError(new Error("boom"))).toBe(true);
  });
});
