import { describe, it, expect } from "vitest";
import {
  levels,
  emptyProgress,
  canUnlock,
  completeLevel,
  pointsFor,
  timeFor,
  restoreProgress,
  journeyState,
} from "./quiz";
import { destinations, matchesDestination } from "./destinations";
describe("Pravila putovanja Hrvatskom", () => {
  it("ima 20 razina od Vukovara do Dubrovnika", () => {
    expect(levels).toHaveLength(20);
    expect(levels[0]?.slug).toBe("vukovar");
    expect(levels[0]?.questions[0]?.question).toContain("Vukovar");
    expect(levels[19]?.slug).toBe("dubrovnik");
    expect(levels[19]?.questions[0]?.question).toContain("Dubrovnika");
  });
  it("svaka lokacija ima 3 do 5 pitanja s četiri odgovora i jednim točnim", () => {
    for (const l of levels) {
      expect(l.questions.length).toBeGreaterThanOrEqual(3);
      expect(l.questions.length).toBeLessThanOrEqual(5);
      for (const q of l.questions) {
        expect(q.answers).toHaveLength(4);
        expect(new Set(q.answers).size).toBe(4);
        expect(q.correct).toBeGreaterThanOrEqual(0);
        expect(q.correct).toBeLessThan(4);
      }
    }
  });
  it("uspješna razina otključava sljedeću destinaciju", () => {
    expect(completeLevel(emptyProgress, 0, 3).unlocked).toBe(1);
    expect(completeLevel(emptyProgress, 0, 3).scores["0"]).toBe(300);
  });
  it("uspjeh traži najmanje 2 točna odgovora", () => {
    expect(canUnlock(1)).toBe(false);
    expect(canUnlock(2)).toBe(true);
    expect(completeLevel(emptyProgress, 0, 1).unlocked).toBe(0);
  });
  it("tri težine imaju odvojene XP vrijednosti", () => {
    expect(pointsFor("Lagano")).toBe(100);
    expect(pointsFor("Srednje")).toBe(150);
    expect(pointsFor("Teško")).toBe(200);
  });
  it("vremenski izazov razlikuje težine", () => {
    expect(timeFor("Lagano")).toBeNull();
    expect(timeFor("Srednje")).toBe(30);
    expect(timeFor("Teško")).toBe(15);
  });
  it("spremanje obnavlja napredak bez dvostrukih bodova za isti rezultat", () => {
    const saved = completeLevel(emptyProgress, 0, 3);
    expect(restoreProgress(JSON.parse(JSON.stringify(saved)))).toEqual(saved);
    expect(completeLevel(saved, 0, 3).scores["0"]).toBe(300);
  });
  it("postojeće bodove prenosi na iste destinacije u novom smjeru", () => {
    const restored = restoreProgress({
      unlocked: 1,
      scores: { "0": 300 },
      stars: { "0": 3 },
      difficulty: "Lagano",
    });
    expect(restored.scores["3"]).toBe(300);
    expect(restored.stars["3"]).toBe(3);
    expect(restored.scores["0"]).toBeUndefined();
    expect(journeyState(restored).current).toBe("osijek");
  });
  it("karta napretka pokazuje dokle je igrač stigao", () => {
    const start = journeyState(emptyProgress);
    expect(start.done).toBe(0);
    expect(start.visited).toEqual([]);
    expect(start.current).toBe("vukovar");
    const after = journeyState(completeLevel(emptyProgress, 0, 3));
    expect(after.done).toBe(1);
    expect(after.visited).toEqual(["vukovar"]);
    expect(after.current).toBe("osijek");
    expect(after.total).toBe(20);
  });
});
describe("Destinacije", () => {
  it("karta sadrži sve tražene gradove i parkove", () => {
    for (const name of [
      "Zagreb",
      "Dubrovnik",
      "Split",
      "Zadar",
      "Šibenik",
      "Rijeka",
      "Pula",
      "Rovinj",
      "Poreč",
      "Osijek",
      "Varaždin",
      "Karlovac",
      "Trogir",
      "Makarska",
      "Opatija",
      "Sinj",
      "Knin",
      "Vukovar",
      "Slavonski Brod",
      "Gospić",
      "Plitvička jezera",
      "NP Krka",
      "NP Kornati",
      "NP Mljet",
      "NP Brijuni",
      "NP Paklenica",
      "Kopački rit",
      "Biokovo",
      "Telašćica",
      "Lonjsko polje",
    ])
      expect(destinations.some((d) => d.name === name)).toBe(true);
  });
  it("traži gradove i znamenitosti bez dijakritičkih znakova", () => {
    const d = destinations.find((x) => x.slug === "sibenik");
    if (!d) throw new Error("Šibenik missing");
    expect(matchesDestination(d, "Sibenik", "", "")).toBe(true);
    expect(matchesDestination(d, "Jakova", "", "")).toBe(true);
    expect(matchesDestination(d, "", "Istra", "")).toBe(false);
  });
});
