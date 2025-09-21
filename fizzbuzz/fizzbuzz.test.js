const fizzBuzz = require("./fizzbuzz");

describe("FizzBuzz", () => {
  it("should be a function", () => {
    expect(typeof fizzBuzz).toEqual("function");
  });

  it("should return the number if not divisble by 3 or 5", () => {
    expect(fizzBuzz(1)).toEqual(1);
    expect(fizzBuzz(17)).toEqual(17);
    expect(fizzBuzz(29)).toEqual(29);
  });

  it("should return Fizz if by 3", () => {
    expect(fizzBuzz(3)).toEqual("Fizz");
    expect(fizzBuzz(6)).toEqual("Fizz");
    expect(fizzBuzz(18)).toEqual("Fizz");
    expect(fizzBuzz(111)).toEqual("Fizz");
  });

  it("should return Buzz if by 5", () => {
    expect(fizzBuzz(5)).toEqual("Buzz");
    expect(fizzBuzz(10)).toEqual("Buzz");
    expect(fizzBuzz(25)).toEqual("Buzz");
    expect(fizzBuzz(100)).toEqual("Buzz");
  });

  it("should return FizzBuzz if by 3 and 5", () => {
    expect(fizzBuzz(15)).toEqual("FizzBuzz");
    expect(fizzBuzz(30)).toEqual("FizzBuzz");
    expect(fizzBuzz(45)).toEqual("FizzBuzz");
  });
});
