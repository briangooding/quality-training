/*
 * Pure grading functions: no DOM access, so they can be unit-tested in Node.
 * Each takes an exercise and the learner's response and returns
 *   { correct: boolean, perItem: boolean[] }   (perItem: which parts were right)
 */
var Grading = (function () {
  function choice(ex, picked) {
    var ok = picked === ex.answer;
    return { correct: ok, perItem: ex.options.map(function (_, i) { return i === ex.answer; }) };
  }

  // picked: array of option indexes
  function multi(ex, picked) {
    var set = {};
    (picked || []).forEach(function (i) { set[i] = true; });
    var perItem = ex.options.map(function (opt, i) { return !!set[i] === !!opt.correct; });
    return { correct: perItem.every(Boolean), perItem: perItem };
  }

  // assigned: array of category indexes, one per item (null = not answered)
  function sort(ex, assigned) {
    var perItem = ex.items.map(function (item, i) { return assigned[i] === item.cat; });
    return { correct: perItem.every(Boolean), perItem: perItem };
  }

  // arrangement: array of original item indexes in the learner's order
  function order(ex, arrangement) {
    var perItem = arrangement.map(function (orig, pos) { return orig === pos; });
    return { correct: perItem.length === ex.items.length && perItem.every(Boolean), perItem: perItem };
  }

  function numeric(ex, value) {
    var n = typeof value === "number" ? value : parseFloat(String(value).replace(/[%,\s]/g, ""));
    var ok = !isNaN(n) && Math.abs(n - ex.answer) <= (ex.tolerance || 0);
    return { correct: ok, perItem: [ok] };
  }

  var graders = { choice: choice, multi: multi, sort: sort, order: order, numeric: numeric };

  function grade(ex, response) {
    var g = graders[ex.type];
    if (!g) throw new Error("Unknown exercise type: " + ex.type);
    return g(ex, response);
  }

  // Deterministic shuffle (seeded by a string) that never returns the original order.
  // Deterministic so a learner sees the same puzzle after a refresh.
  function shuffledIndexes(n, seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    function rand() { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }
    var idx = [];
    for (var k = 0; k < n; k++) idx.push(k);
    for (var j = n - 1; j > 0; j--) {
      var r = Math.floor(rand() * (j + 1));
      var t = idx[j]; idx[j] = idx[r]; idx[r] = t;
    }
    var identity = idx.every(function (v, p) { return v === p; });
    if (identity && n > 1) idx.push(idx.shift()); // rotate so it's never already solved
    return idx;
  }

  return { grade: grade, shuffledIndexes: shuffledIndexes };
})();

if (typeof module !== "undefined") module.exports = Grading;
