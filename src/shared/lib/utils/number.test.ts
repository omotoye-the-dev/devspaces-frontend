import { describe, expect, it } from "vitest";
import { formatCompactCount } from "@/shared/lib/utils/number";

describe("formatCompactCount", () => {
  it("leaves small counts as they are", () => {
    expect(formatCompactCount(0)).toBe("0");
    expect(formatCompactCount(999)).toBe("999");
  });

  it("shortens thousands and drops a trailing .0", () => {
    expect(formatCompactCount(1000)).toBe("1k");
    expect(formatCompactCount(1250)).toBe("1.3k");
    expect(formatCompactCount(12_000)).toBe("12k");
  });
});
