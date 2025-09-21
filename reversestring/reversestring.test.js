const reverseString = require("./reversestring");

describe("Reverse string", () => {
  it("should be a function", () => {
    expect(typeof reverseString).toEqual("function");
  });

  it("should return a string", () => {
    expect(typeof reverseString("hello")).toEqual("string");
  });

  it("should return the reverse string", () => {
    expect(reverseString("hello")).toEqual("olleh");
    expect(reverseString("Hello World")).toEqual("dlroW olleH");
    expect(reverseString("bye")).toEqual("eyb");
    expect(reverseString("wow")).toEqual("wow");
  });
});
