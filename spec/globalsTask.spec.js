const { sum, positive } = require("../index");
describe("testing math utilities", () => {
  it("sum function should equal to sum of the values", () => {
    const result = sum([1, 2, 3, 4]);
    expect(result).toEqual(10);
  });

  it("positive function should equal to positive values", () => {
    const result = positive([-1, 2, -3, 4]);
    expect(result).toEqual([2, 4]);
  });
});
