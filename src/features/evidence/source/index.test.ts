import { officialDirectorySource } from "./fixtures";
import { sourceSchema } from ".";

describe("sourceSchema", () => {
  it("accepts a canonical source", () => {
    expect(sourceSchema.parse(officialDirectorySource)).toEqual(
      officialDirectorySource,
    );
  });

  it("rejects invalid source URLs", () => {
    expect(() =>
      sourceSchema.parse({
        ...officialDirectorySource,
        url: "not-a-url",
      }),
    ).toThrow();
  });

  it.each(["javascript:alert(1)", "data:text/html,<p>x</p>", "ftp://a.de/x"])(
    "rejects the non-web URL %s",
    (url) => {
      expect(
        sourceSchema.safeParse({ ...officialDirectorySource, url }).success,
      ).toBe(false);
    },
  );
});
