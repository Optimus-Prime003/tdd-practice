// multiply.test.js
import { describe, test, expect } from "vitest";
import { multiply } from "./multiply.js";

describe("multiply function", () => {
    test("2 * 3 = 6", () => {
        expect(multiply(2, 3)).toBe(6);
    });
    test("0 * 5 = 0", () => {
        expect(multiply(0, 5)).toBe(0);
    });
});
