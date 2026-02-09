// findMax.test.js
import { describe, test, expect } from "vitest";
import { findMax } from "./findMax.js";

describe("findMax function", () => {
    test("[1, 2, 3] returns 3", () => {
        expect(findMax([1, 2, 3])).toBe(3);
    });
    test("[-1, -5, -3] returns -1", () => {
        expect(findMax([-1, -5, -3])).toBe(-1);
    });
});
