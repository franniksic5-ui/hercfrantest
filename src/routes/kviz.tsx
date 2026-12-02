import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Lock, MapPin, RotateCcw, Star, Trophy, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CroatiaStaticMap } from "@/components/croatia-static-map";
import {
  levels,
  levelSlugs,
  emptyProgress,
  restoreProgress,
  completeLevel,
  canUnlock,
  pointsFor,
  timeFor,
  journeyState,
  type Progress,
  type Difficulty,
} from "@/data/quiz";
import { getDestination } from "@/data/destinations";
import { seo } from "@/lib/seo";
export const Route = createFileRoute("/kviz")({
  head: () =>
    seo(
      "Putovanje Hrvatskom — Challenge",
      "Krenite iz Vukovara prema Dubrovniku kroz 20 destinacija. Odgovarajte na pitanja i skupljajte bodove.",
    ),
  component: Quiz,
});
function Quiz() {
  const [p, setP] = useState<Progress>(emptyProgress);
  const [loaded, setLoaded] = useState(false);
  const [level, setLevel] = useState(0);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [savingError, setSavingError] = useState("");
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    setSeconds(timeFor(p.difficulty));
  }, [p.difficulty, index, level, done]);
  useEffect(() => {
    if (answer !== null || done || seconds === null) return;
    if (seconds <= 0) {
      setAnswer(-1);
      return;
    }
    const t = window.setTimeout(() => setSeconds((s) => (s === null ? null : s - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [seconds, answer, done]);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("franherc-journey");
      if (saved) {
        const restored = restoreProgress(JSON.parse(saved));
        setP(restored);
        setLevel(Math.min(restored.unlocked, 19));
      }
    } catch {
      setSavingError("Spremanje napretka nije dostupno u ovom pregledniku.");
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem("franherc-journey", JSON.stringify(p));
      } catch {
        setSavingError("Napredak se ne može spremiti u ovom pregledniku.");
      }
  }, [p, loaded]);
  const current = levels[level];
  const question = current?.questions[index];
  const journey = useMemo(() => journeyState(p), [p]);
  const here = getDestination(journey.current);
  if (!current || !question) return null;
  const total = Object.values(p.scores).reduce((a, b) => a + b, 0);
  const choose = (n: number) => {
    if (answer !== null) return;
    setAnswer(n);
    if (n === question.correct) setCorrect((c) => c + 1);
  };
  const restartLevel = (n: number) => {
    setLevel(n);
    setIndex(0);
    setCorrect(0);
    setAnswer(null);
    setDone(false);
  };
  const next = () => {
    if (index === 2) {
      setDone(true);
      setP((old) => completeLevel(old, level, correct));
    } else {
      setIndex((i) => i + 1);
      setAnswer(null);
    }
  };
  return (
    <main className="section page-top">
      <p className="eyebrow">
        <MapPin size={14} /> FRAN&HERC CHALLENGE
      </p>
      <div className="section-heading">
        <div>
          <h1 className="page-title">Putovanje Hrvatskom.</h1>
          <p className="section-intro">Vaša avantura vodi od Vukovara do Dubrovnika.</p>
        </div>
        <div className="flex gap-5 text-sm items-center">
          <Trophy className="text-gold" />
          <strong>{total} XP</strong>
          <span className="text-muted-foreground">
            {Object.keys(p.stars).length} / 20 destinacija
          </span>
        </div>
      </div>
      <div className="filter-row">
        <div className="flex gap-1 bg-secondary p-1 rounded-md">
          {(["Lagano", "Srednje", "Teško"] as Difficulty[]).map((d) => (
            <Button
              key={d}
              size="sm"
              variant={p.difficulty === d ? "default" : "ghost"}
              disabled={index > 0 || answer !== null}
              onClick={() => setP((old) => ({ ...old, difficulty: d }))}
            >
              {d}
            </Button>
          ))}
        </div>
        <Button
          variant="ghost"
          onClick={() => {
            if (window.confirm("Želite li izbrisati napredak i započeti ponovno?")) {
              setP({ ...emptyProgress });
              restartLevel(0);
            }
          }}
        >
          <RotateCcw />
          Ponovno igranje
        </Button>
      </div>
      {savingError && (
        <p role="status" className="text-sm text-destructive mb-4">
          {savingError}
        </p>
      )}
      <div className="mb-8">
        <div className="journey-status">
          <div className="journey-status-head">
            {here && (
              <img
                src={here.image}
                alt={here.imageCaption}
                className="journey-photo"
                width={160}
                height={110}
              />
            )}
            <div className="journey-status-text">
              <p className="eyebrow">
                <MapPin size={14} /> DOKLE STE STIGLI
              </p>
              <p className="journey-status-line">
                <strong>{here?.name ?? journey.current}</strong>
                <span className="text-muted-foreground">
                  {" "}
                  · {journey.done} od {journey.total} destinacija riješeno
                </span>
              </p>
              <div
                className="journey-bar"
                role="img"
                aria-label={`Riješeno ${journey.done} od ${journey.total} destinacija`}
              >
                <div
                  className="journey-bar-fill"
                  style={{ width: `${(journey.done / journey.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
        <CroatiaStaticMap
          visited={journey.visited}
          current={journey.current}
          order={levelSlugs}
        />
        <div className="static-map-legend">
          <span>
            <i className="static-map-legend__dot--visited" /> Riješeno
          </span>
          <span>
            <i className="static-map-legend__dot--current" /> Tu si
          </span>
          <span>
            <i className="static-map-legend__dot--locked" /> Zaključano
          </span>
        </div>
      </div>
      <div className="quiz-layout">
        <aside>
          <p className="text-xs font-semibold mb-4">VAŠE PUTOVANJE</p>
          <div className="quiz-stops">
            {levels.map((l, i) => (
              <Button
                key={l.slug}
                variant={i === level ? "secondary" : "ghost"}
                disabled={i > p.unlocked}
                className="justify-start h-11"
                onClick={() => restartLevel(i)}
              >
                <span className="text-muted-foreground w-5">{String(i + 1).padStart(2, "0")}</span>
                {l.name}
                <span className="ml-auto">
                  {i > p.unlocked ? (
                    <Lock size={12} />
                  ) : p.stars[String(i)] ? (
                    <Star size={13} className="text-gold" />
                  ) : null}
                </span>
              </Button>
            ))}
          </div>
        </aside>
        <section>
          {done ? (
            <div className="quiz-question text-center" role="status">
              <Trophy size={44} className="text-gold mx-auto mb-5" />
              <p className="eyebrow justify-center">
                {p.unlocked === 20 && canUnlock(correct)
                  ? "PUTOVANJE JE ZAVRŠENO"
                  : "RAZINA JE ZAVRŠENA"}
              </p>
              <h2>{canUnlock(correct) ? "Bravo, putniče!" : "Pokušajte još jednom."}</h2>
              <p className="text-muted-foreground text-sm mt-4">
                {correct} od 3 točna odgovora · {correct * pointsFor(p.difficulty)} XP
              </p>
              <div className="flex justify-center gap-3 my-7">
                {[1, 2, 3].map((n) => (
                  <Star
                    key={n}
                    size={32}
                    className={n <= correct ? "text-gold fill-gold" : "text-muted-foreground"}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-7">
                {canUnlock(correct)
                  ? level === 19
                    ? "Upoznali ste svih 20 destinacija. Hrvatska vas čeka!"
                    : `Sljedeća stanica: ${levels[level + 1]?.name}.`
                  : "Za sljedeću destinaciju potrebna su barem 2 točna odgovora."}
              </p>
              <div className="flex justify-center gap-3">
                <Button variant="outline" onClick={() => restartLevel(level)}>
                  <RotateCcw />
                  Pokušaj ponovno
                </Button>
                {canUnlock(correct) && level < 19 && (
                  <Button onClick={() => restartLevel(level + 1)}>
                    Sljedeća destinacija <ArrowRight />
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="quiz-question">
              <div className="flex justify-between text-xs text-muted-foreground mb-5">
                <span>RAZINA {level + 1} / 20</span>
                <span>PITANJE {index + 1} / 3</span>
              </div>
              <div className="h-1 bg-border mb-7 rounded-full overflow-hidden">
                <div
                  className={
                    index === 0
                      ? "h-full bg-primary w-1/3"
                      : index === 1
                        ? "h-full bg-primary w-2/3"
                        : "h-full bg-primary w-full"
                  }
                />
              </div>
              <div className="flex justify-between">
                <p className="eyebrow">{current.name}</p>
                {seconds !== null && (
                  <span
                    className="text-xs font-semibold text-primary"
                    aria-label="Preostalo vrijeme"
                  >
                    {seconds} s
                  </span>
                )}
              </div>
              <h2>{question.question}</h2>
              <div className="answers">
                {question.answers.map((a, n) => (
                  <Button
                    key={a}
                    variant={
                      answer === null
                        ? "outline"
                        : n === question.correct
                          ? "default"
                          : answer === n
                            ? "destructive"
                            : "outline"
                    }
                    disabled={answer !== null}
                    onClick={() => choose(n)}
                  >
                    <span className="text-xs opacity-60">{String.fromCharCode(65 + n)}</span>
                    {a}
                    {answer !== null && n === question.correct ? (
                      <Check className="ml-auto" />
                    ) : answer === n ? (
                      <X className="ml-auto" />
                    ) : null}
                  </Button>
                ))}
              </div>
              {answer !== null && (
                <div className="mt-7" role="status">
                  <p className="font-semibold text-sm">
                    {answer === question.correct
                      ? "Točno! Odlično poznajete Hrvatsku."
                      : "Ovaj put nije točno."}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 mb-5">{question.explanation}</p>
                  <Button onClick={next}>
                    {index === 2 ? "Završi razinu" : "Sljedeće pitanje"}
                    <ArrowRight />
                  </Button>
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-6">
                {p.difficulty === "Lagano"
                  ? "100 XP po točnom odgovoru"
                  : p.difficulty === "Srednje"
                    ? "150 XP po točnom odgovoru"
                    : "200 XP po točnom odgovoru"}
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
