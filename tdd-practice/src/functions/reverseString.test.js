// reverseString.test.js
import { describe, test, expect } from "vitest";
import { reverseString } from "./reverseString.js";

describe("reverseString function", () => {
    test('"hello" becomes "olleh"', () => {
        expect(reverseString("hello")).toBe("olleh");
    });
    test('"a" stays "a"', () => {
        expect(reverseString("a")).toBe("a");
    });
});
