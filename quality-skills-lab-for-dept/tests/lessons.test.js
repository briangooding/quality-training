// Run with: node --test
// Checks that every lesson's answer key is well formed and that grading behaves.
const test = require("node:test");
const assert = require("node:assert/strict");
const { LESSONS, CAPSTONE } = require("../js/lessons.js");
const Grading = require("../js/grading.js");

test("lesson and exercise ids are unique", () => {
  const ids = [];
  LESSONS.forEach((l) => { ids.push(l.id); l.exercises.forEach((e) => ids.push(e.id)); });
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(!ids.includes(CAPSTONE.id), "capstone id must not clash with a lesson");
});

test("every lesson has the required fields and at least one exercise", () => {
  for (const l of LESSONS) {
    for (const f of ["id", "module", "title", "body"]) assert.ok(l[f], `${l.id} missing ${f}`);
    assert.ok(l.minutes > 0, `${l.id} minutes`);
    assert.ok(l.exercises.length > 0, `${l.id} has no exercises`);
  }
});

test("every answer key is valid and every answer explains why", () => {
  for (const l of LESSONS) {
    for (const ex of l.exercises) {
      const where = `${ex.id} (${ex.type})`;
      assert.ok(ex.prompt, `${where} prompt`);
      switch (ex.type) {
        case "choice":
          assert.ok(ex.options.length >= 2, where);
          assert.ok(ex.answer >= 0 && ex.answer < ex.options.length, `${where} answer out of range`);
          ex.options.forEach((o) => assert.ok(o.text && o.why, `${where} option needs text and why`));
          break;
        case "multi":
          assert.ok(ex.options.some((o) => o.correct), `${where} needs a correct option`);
          assert.ok(ex.options.some((o) => !o.correct), `${where} needs a distractor`);
          ex.options.forEach((o) => assert.ok(o.text && o.why, `${where} option needs text and why`));
          break;
        case "sort":
          assert.ok(ex.categories.length >= 2, where);
          ex.items.forEach((it) => {
            assert.ok(it.text && it.why, `${where} item needs text and why`);
            assert.ok(Number.isInteger(it.cat) && it.cat >= 0 && it.cat < ex.categories.length, `${where} bad cat for "${it.text}"`);
          });
          // every category should be used, or it's a pointless distractor
          ex.categories.forEach((_, ci) => assert.ok(ex.items.some((it) => it.cat === ci), `${where} unused category ${ex.categories[ci]}`));
          break;
        case "order":
          assert.ok(ex.items.length >= 3, where);
          ex.items.forEach((it) => assert.ok(it.text && it.why, `${where} item needs text and why`));
          break;
        case "numeric":
          assert.equal(typeof ex.answer, "number", where);
          assert.ok(ex.why, `${where} why`);
          break;
        default:
          assert.fail(`${where}: unknown type`);
      }
    }
  }
});

test("grading accepts the answer key and rejects a wrong answer", () => {
  for (const l of LESSONS) {
    for (const ex of l.exercises) {
      let right, wrong;
      switch (ex.type) {
        case "choice": right = ex.answer; wrong = (ex.answer + 1) % ex.options.length; break;
        case "multi":
          right = ex.options.map((o, i) => (o.correct ? i : -1)).filter((i) => i >= 0);
          wrong = right.slice(1);
          break;
        case "sort":
          right = ex.items.map((it) => it.cat);
          wrong = right.map((c) => (c + 1) % ex.categories.length);
          break;
        case "order":
          right = ex.items.map((_, i) => i);
          wrong = right.slice().reverse();
          break;
        case "numeric": right = String(ex.answer); wrong = ex.answer + 10; break;
      }
      assert.equal(Grading.grade(ex, right).correct, true, `${ex.id} should accept the key`);
      assert.equal(Grading.grade(ex, wrong).correct, false, `${ex.id} should reject a wrong answer`);
    }
  }
});

test("numeric grading tolerates a % sign and spaces", () => {
  const ex = { type: "numeric", answer: 78, tolerance: 0.5 };
  assert.equal(Grading.grade(ex, " 78 % ").correct, true);
  assert.equal(Grading.grade(ex, "abc").correct, false);
});

test("shuffle is a stable permutation that is never already solved", () => {
  for (let n = 2; n <= 10; n++) {
    for (const seed of ["a", "rca-5whys-1", "capa-lifecycle-1", "x" + n]) {
      const s = Grading.shuffledIndexes(n, seed);
      assert.deepEqual(s.slice().sort((a, b) => a - b), [...Array(n).keys()]);
      assert.ok(s.some((v, i) => v !== i), `identity for n=${n} seed=${seed}`);
      assert.deepEqual(Grading.shuffledIndexes(n, seed), s, "must be deterministic");
    }
  }
});
