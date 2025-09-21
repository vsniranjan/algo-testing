const palindrome = require("./palindrome");

describe("Checks for palindrome", () => {
  it("should be a function", () => {
    expect(typeof palindrome).toEqual("function");
  });

  it("should return a boolean", () => {
    expect(typeof palindrome("hello")).toEqual("boolean");
  });

  it("should return true if the word is a palindrome", () => {
    expect(palindrome("tacocat")).toBeTruthy();
    expect(palindrome("wow")).toBeTruthy();
    expect(palindrome("kayak")).toBeTruthy();
    expect(palindrome("rotator")).toBeTruthy();
  });

  it("should return false if the word is not a palindrome", () => {
    expect(palindrome("hello")).toBeFalsy();
    expect(palindrome("Hello World")).toBeFalsy();
  });

  it("should return false if the word includes spaces", () => {
    expect(palindrome(" tacocat")).toBeFalsy();
    expect(palindrome("wow ")).toBeFalsy();
    expect(palindrome("kay ak")).toBeFalsy();
    expect(palindrome(" rotator ")).toBeFalsy();
  });
});
