import { describe, expect, it } from "vitest";
import { destinations, photo } from "@/data/destinations";

const correctedPhotoSlugs = [
  "dakovo",
  "delnice",
  "fuzine",
  "gospic",
  "groznjan",
  "karlovac",
  "knin",
  "kopacki-rit",
  "lonjsko-polje",
  "motovun",
  "osijek",
  "rastoke",
  "sinj",
  "slavonski-brod",
  "slunj",
];

describe("Destination photography", () => {
  it.each(correctedPhotoSlugs)("%s uses its own location photo", (slug) => {
    const destination = destinations.find((item) => item.slug === slug);

    expect(destination).toBeDefined();
    expect(destination?.image).toBe(photo(slug));
    expect(destination?.image).not.toBe("");
  });
});
