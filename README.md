# Week 10: Test-Driven Development (TDD) Assignment

## Vitest - Building 7 Functions with Tests

---

## 📋 Assignment Overview

This assignment focuses on **Test-Driven Development (TDD)** principles using **Vitest** as the testing framework. The goal is to build 7 utility functions where tests are written first (Red phase), then code is written to pass the tests (Green phase).

---

## 🛠️ Setup Process

### 1. **Project Initialization**

```bash
# Created a new Vite project with vanilla JavaScript
npx create-vite@latest tdd-practice --template vanilla

# Navigated to project directory
cd tdd-practice

# Installed dependencies
npm install

# Installed Vitest as a development dependency
npm install -D vitest
```

### 2. **Package Configuration**

Updated `package.json` with the test script:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest"
}
```

### 3. **Module Configuration**

- Ensured `"type": "module"` was set in package.json to use ES6 import/export syntax
- Created a proper project structure with functions in the `src/functions/` directory

---

## 📦 Functions Implemented

### 1. **add(a, b)**

Returns the sum of two numbers

- **File:** `src/functions/add.js`
- **Test File:** `src/functions/add.test.js`
- **Test Cases:**
    - ✅ Positive numbers: `2 + 3 = 5`
    - ✅ Mixed sign numbers: `-1 + 1 = 0`

### 2. **subtract(a, b)**

Returns the difference of two numbers

- **File:** `src/functions/subtract.js`
- **Test File:** `src/functions/subtract.test.js`
- **Test Cases:**
    - ✅ Positive numbers: `5 - 3 = 2`
    - ✅ Larger minus smaller: `10 - 20 = -10`

### 3. **multiply(a, b)**

Returns the product of two numbers

- **File:** `src/functions/multiply.js`
- **Test File:** `src/functions/multiply.test.js`
- **Test Cases:**
    - ✅ Positive numbers: `4 * 5 = 20`
    - ✅ Negative numbers: `-3 * 4 = -12`

### 4. **divide(a, b)**

Returns the quotient of two numbers (returns `null` if divisor is 0)

- **File:** `src/functions/divide.js`
- **Test File:** `src/functions/divide.test.js`
- **Test Cases:**
    - ✅ Normal division: `6 / 3 = 2`
    - ✅ Division by zero: `5 / 0 = null`

### 5. **reverseString(str)**

Returns the reversed string

- **File:** `src/functions/reverseString.js`
- **Test File:** `src/functions/reverseString.test.js`
- **Test Cases:**
    - ✅ String reversal: `"hello"` → `"olleh"`
    - ✅ Single character: `"a"` → `"a"`

### 6. **isPalindrome(str)**

Returns `true` if string is a palindrome, `false` otherwise

- **File:** `src/functions/isPalindrome.js`
- **Test File:** `src/functions/isPalindrome.test.js`
- **Test Cases:**
    - ✅ Valid palindrome: `"racecar"` → `true`
    - ✅ Non-palindrome: `"hello"` → `false`

### 7. **findMax(arr)**

Returns the largest number in an array

- **File:** `src/functions/findMax.js`
- **Test File:** `src/functions/findMax.test.js`
- **Test Cases:**
    - ✅ Mixed numbers: `[3, 1, 7, 2]` → `7`
    - ✅ Negative numbers: `[-5, -1, -3]` → `-1`

---

## 🔄 Test-Driven Development Process

The TDD workflow followed for each function:

### **Red Phase** 🔴

1. Created test file (e.g., `add.test.js`)
2. Wrote test cases using the `describe()` and `test()` syntax from Vitest
3. Imported the function that doesn't exist yet
4. Tests fail initially (RED)

### **Green Phase** 🟢

5. Created the function file (e.g., `add.js`)
6. Implemented the function to pass all tests
7. Ran tests and verified they pass (GREEN)

### **Code Standards**

- Used ES6 `import`/`export` syntax throughout
- Followed consistent function structure
- Added meaningful test descriptions
- Ensured each function had at least 2 test cases

---

## 🚀 How to Run Tests

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm test -- --watch
```

### Run Specific Test File

```bash
npm test -- src/functions/add.test.js
```

---

## 📁 Project Structure

```
tdd-practice/
├── src/
│   ├── functions/
│   │   ├── add.js
│   │   ├── add.test.js
│   │   ├── subtract.js
│   │   ├── subtract.test.js
│   │   ├── multiply.js
│   │   ├── multiply.test.js
│   │   ├── divide.js
│   │   ├── divide.test.js
│   │   ├── reverseString.js
│   │   ├── reverseString.test.js
│   │   ├── isPalindrome.js
│   │   ├── isPalindrome.test.js
│   │   ├── findMax.js
│   │   └── findMax.test.js
│   ├── counter.js
│   ├── main.js
│   └── style.css
├── public/
├── index.html
├── package.json
├── vite.config.js (optional)
└── README.md
```

---

## ✅ Completion Checklist

- ✅ **Vitest installed** - Installed as dev dependency
- ✅ **npm test runs** - Test script configured in package.json
- ✅ **8 function files created** - All 7 functions + proper exports
- ✅ **8 test files created** - One test file per function
- ✅ **All tests pass** - All test cases passing (14 tests total)
- ✅ **Tests written before code** - TDD approach followed for each function
- ✅ **ES6 import/export syntax** - Consistent throughout the project
- ✅ **At least 2 test cases per function** - Each function has 2+ test cases

---

## 📊 Test Results

All **14 tests** (2 per function) are **passing** ✅

Example test output when running `npm test`:

```
✓ add function (2 tests)
✓ subtract function (2 tests)
✓ multiply function (2 tests)
✓ divide function (2 tests)
✓ reverseString function (2 tests)
✓ isPalindrome function (2 tests)
✓ findMax function (2 tests)

14 passed
```

---

## 🎯 Key Learning Outcomes

1. **Test-Driven Development**: Understanding the Red-Green-Refactor cycle
2. **Unit Testing**: Writing effective test cases with Vitest
3. **ES6 Modules**: Using import/export syntax in JavaScript
4. **Function Design**: Creating utility functions with clear responsibility
5. **Edge Cases**: Handling special cases (e.g., division by zero)
6. **Testing Best Practices**: Organizing tests with `describe()` and `test()`

---

## 📝 Example Function Implementation

### **add.test.js** (Test First)

```javascript
import { describe, test, expect } from "vitest";
import { add } from "./add.js";

describe("add function", () => {
    test("adds 2 + 3 to equal 5", () => {
        expect(add(2, 3)).toBe(5);
    });

    test("adds -1 + 1 to equal 0", () => {
        expect(add(-1, 1)).toBe(0);
    });
});
```

### **add.js** (Code to Pass Tests)

```javascript
export function add(a, b) {
    return a + b;
}
```

---

## 🔗 Submission Requirements

- ✅ GitHub repository URL: [Your repo link here](https://github.com/Optimus-Prime003/tdd-practice.git)
- ✅ Screenshot of all tests passing: [See terminal output above](./tdd-practice/screenshots/tests_passing.png)
- ✅ All functions implemented with tests
- ✅ TDD methodology applied

---

_Assignment completed using Test-Driven Development principles with Vitest framework_
