import { describe, expect, test } from "bun:test";
import { transformCustomerToContent } from "./transform";

const getLines = (customer: Parameters<typeof transformCustomerToContent>[0]) =>
  transformCustomerToContent(customer)?.content.map((p) => p.content[0]?.text);

const denver = { city: "Denver", state: "CO", zip: "80202" };

describe("transformCustomerToContent city line", () => {
  test.each([
    [{ ...denver, countryCode: "US" }, ["Denver, CO 80202"]],
    [{ ...denver, countryCode: "us" }, ["Denver, CO 80202"]],
    [
      { ...denver, country: "United States" },
      ["Denver, CO 80202", "United States"],
    ],
    [
      { ...denver, country: "United States of America" },
      ["Denver, CO 80202", "United States of America"],
    ],
    [{ ...denver, country: "USA" }, ["Denver, CO 80202", "USA"]],
    [{ ...denver, country: "us" }, ["Denver, CO 80202", "us"]],
    [
      { ...denver, countryCode: "SE", country: "United States" },
      ["80202 Denver", "United States"],
    ],
    [{ city: "Denver", zip: "80202", countryCode: "US" }, ["Denver, 80202"]],
    [{ city: "Denver", state: "CO", countryCode: "US" }, ["Denver, CO"]],
    [{ state: "CO", zip: "80202", countryCode: "US" }, ["CO 80202"]],
    [{ city: "Denver", countryCode: "US" }, ["Denver"]],
    [
      {
        city: "Stockholm",
        state: "Stockholm County",
        zip: "111 22",
        countryCode: "SE",
      },
      ["111 22 Stockholm"],
    ],
    [{ city: "Stockholm", zip: "111 22" }, ["111 22 Stockholm"]],
    [{ countryCode: "US" }, []],
  ])("%j", (customer, expected) => {
    expect(getLines(customer)).toEqual(expected);
  });
});
