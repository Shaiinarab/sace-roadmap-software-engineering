import { readFileSync } from "node:fs";

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};
const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");

const track = JSON.parse(read("../track.json"));
const indexHtml = read("../index.html");
const stagesHtml = read("../stages.html");
const engine = read("../assets/sace-diag.js");

const match = indexHtml.match(/window\.SACE_DIAG\s*=\s*(\{[\s\S]*?\});/);
let config = null;
if (!match) {
  errors.push("index.html: window.SACE_DIAG configuration not found");
} else {
  try {
    config = JSON.parse(match[1]);
  } catch {
    errors.push("index.html: diagnostic configuration is not valid JSON");
  }
}

assert(track.code === "SE", "track.json: expected SE course code");
assert(Array.isArray(track.stages) && track.stages.length === 8, "track.json: expected eight curriculum stages");
assert(track.stages.reduce((sum, stage) => sum + stage.hours, 0) === 76,
  "track.json: planned stage hours must add up to 76");
assert(indexHtml.includes('id="sace-diag" aria-live="polite"'),
  "index.html: diagnostic root must announce updates to assistive technology");
assert(stagesHtml.includes('href="index.html#sace-diag"'),
  "stages.html: diagnostic navigation must link to the real index-page anchor");
assert(!stagesHtml.includes('id="sace-diag"'),
  "stages.html: should not create a duplicate diagnostic root without a second config");

if (config) {
  assert(typeof config.title === "string" && config.title.includes("خودارزیابی"),
    "diagnostic title must describe an orientation self-check");
  assert(typeof config.intro === "string" && config.intro.includes("نقطه شروع پیشنهادی"),
    "diagnostic intro must explain the suggested starting point");
  assert(Array.isArray(config.stages) && config.stages.length === track.stages.length,
    "diagnostic stage count must match track.json");

  const stageNums = new Set();
  let totalQuestions = 0;
  for (const [i, stage] of track.stages.entries()) {
    const quizStage = config.stages[i];
    const label = "stage " + (i + 1);
    assert(!stageNums.has(stage.num), label + ": duplicate stage number");
    stageNums.add(stage.num);

    assert(quizStage, label + ": corresponding diagnostic stage is missing");
    if (!quizStage) continue;
    assert(quizStage.num === String(stage.num), label + ": diagnostic stage number differs from track.json");
    assert(quizStage.title === stage.title, label + ": diagnostic stage title differs from track.json");
    assert(Array.isArray(stage.quiz) && stage.quiz.length >= 1, label + ": at least one source quiz question is required");
    assert(Array.isArray(quizStage.qs) && quizStage.qs.length === stage.quiz.length,
      label + ": diagnostic question count differs from track.json");

    for (const [qIndex, question] of (stage.quiz || []).entries()) {
      totalQuestions += 1;
      const diagnosticQuestion = quizStage.qs[qIndex];
      const qLabel = label + ", question " + (qIndex + 1);
      assert(diagnosticQuestion, qLabel + ": diagnostic question is missing");
      if (!diagnosticQuestion) continue;
      assert(diagnosticQuestion.q === question.q, qLabel + ": question text differs from track.json");
      assert(JSON.stringify(diagnosticQuestion.opts) === JSON.stringify(question.opts),
        qLabel + ": option list differs from track.json");
      assert(diagnosticQuestion.a === question.a, qLabel + ": answer index differs from track.json");
      assert(diagnosticQuestion.concept === question.concept, qLabel + ": concept differs from track.json");
      assert(Array.isArray(question.opts) && question.opts.length >= 2, qLabel + ": at least two options are required");
      assert(Number.isInteger(question.a) && question.a >= 0 && question.a < question.opts.length,
        qLabel + ": answer index is outside the options range");
      assert(typeof question.q === "string" && question.q.trim(), qLabel + ": prompt is required");
    }
  }

  assert(totalQuestions === 8, "expected eight orientation questions; update this invariant with a reviewed curriculum change");
  assert(Array.isArray(config.nextLinks) && config.nextLinks.length > 0, "diagnostic nextLinks are required");
  for (const link of config.nextLinks || []) {
    assert(typeof link.t === "string" && link.t.trim(), "next link title is required");
    assert(typeof link.d === "string" && link.d.trim(), "next link description is required");
    try {
      const url = new URL(link.href);
      assert(url.protocol === "https:", "next link must use HTTPS: " + link.href);
    } catch {
      errors.push("invalid next link URL: " + link.href);
    }
  }
}

for (const stage of track.stages || []) {
  assert(stagesHtml.includes(stage.title), "stages.html: missing stage title " + stage.title);
  assert(indexHtml.includes(stage.title), "index.html: missing stage title " + stage.title);
}

assert(!engine.includes("innerHTML"), "diagnostic engine must not interpolate configured content into innerHTML");
assert(engine.includes("textContent") && engine.includes("safeHref"),
  "diagnostic engine must use safe text and link rendering");
assert(!engine.includes("مسلط") && !engine.includes("mastered"),
  "diagnostic engine must not claim mastery from a one-question self-check");
assert(engine.includes("نقطه شروع پیشنهادی"),
  "diagnostic engine must describe the outcome as a suggested starting point");
assert(!engine.includes("حفره‌های پیش‌نیاز"),
  "future missed stages must not be mislabeled as prerequisite gaps");
assert(!indexHtml.includes("جایت را دقیق می‌گوید") && !indexHtml.includes("دقیقا می‌گوید"),
  "landing page must not promise exact placement");

if (errors.length) {
  console.error("Curriculum validation failed with " + errors.length + " issue(s):");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("Curriculum valid: 8 stages, 76 planned hours, 8 orientation questions.");
  console.log("The diagnostic configuration matches track.json; pages are synchronized.");
  console.log("The self-check is an orientation aid, not a standardized proficiency assessment.");
}
