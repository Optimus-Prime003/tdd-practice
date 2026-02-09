// divide.test.js
import { describe, test, expect } from "vitest";
import { divide } from "./divide.js";

describe("divide function", () => {
    test("6 / 3 = 2", () => {
        expect(divide(6, 3)).toBe(2);
    });
    test("division by zero returns null", () => {
        expect(divide(5, 0)).toBeNull();
    });
});
