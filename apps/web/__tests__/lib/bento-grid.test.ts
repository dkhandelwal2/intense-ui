import { describe, it, expect } from "vitest";
import { computeBentoSpanClasses } from "../../src/components/components-showcase/constants";

function extractSpan(cls: string, prefix: "md:col-span-" | "lg:col-span-"): number {
  const match = cls.match(new RegExp(`${prefix}(\\d+)`));
  return match ? Number(match[1]) : 0;
}

function assertCompleteRows(spans: number[], rowWidth: number) {
  let rowSum = 0;
  for (const span of spans) {
    expect(span).toBeGreaterThan(0);
    expect(span).toBeLessThanOrEqual(rowWidth);
    rowSum += span;
    expect(rowSum).toBeLessThanOrEqual(rowWidth);
    if (rowSum === rowWidth) {
      rowSum = 0;
    }
  }
  expect(rowSum).toBe(0);
}

describe("computeBentoSpanClasses", () => {
  it("packs every row to exactly 6 cols on md and 12 cols on lg for any count 1..25", () => {
    for (let count = 1; count <= 25; count++) {
      const slugs = Array.from({ length: count }, (_, i) =>
        i === 0 ? "github-activity" : `component-${i}`
      );

      for (const isDefaultBento of [true, false]) {
        const classes = computeBentoSpanClasses(slugs, isDefaultBento);
        expect(classes).toHaveLength(count);

        const mdSpans = classes.map((c) => extractSpan(c, "md:col-span-"));
        const lgSpans = classes.map((c) => extractSpan(c, "lg:col-span-"));

        assertCompleteRows(mdSpans, 6);
        assertCompleteRows(lgSpans, 12);
      }
    }
  });
});
