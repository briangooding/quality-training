/*
 * Quality Skills Lab: renders lessons and interactive exercises.
 * Plain browser JavaScript, no build step. Depends on LESSONS, CAPSTONE (lessons.js)
 * and Grading (grading.js), which index.html loads first.
 */
(function () {
  "use strict";

  var STORE_KEY = "qsl-progress-v1";
  var progress = loadProgress(); // { [exerciseId]: true } once solved

  var $ = function (sel, root) { return (root || document).querySelector(sel); };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return; // skip unset attributes
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k]; // only used for our own lesson content
      else if (k.slice(0, 2) === "on") node.addEventListener(k.slice(2), attrs[k]);
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return node;
  }

  /* ───────────── Progress ───────────── */
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch (e) { /* private mode: progress just won't persist */ }
  }
  function lessonDone(lesson) {
    return lesson.exercises.every(function (ex) { return progress[ex.id]; });
  }

  /* ───────────── Sidebar ───────────── */
  function renderNav(activeId) {
    var nav = $("#nav");
    nav.innerHTML = "";
    var currentModule = null, list = null;

    LESSONS.forEach(function (lesson, i) {
      if (lesson.module !== currentModule) {
        currentModule = lesson.module;
        nav.appendChild(el("h2", { class: "nav-module", text: currentModule }));
        list = el("ol", { class: "nav-list" });
        nav.appendChild(list);
      }
      var done = lessonDone(lesson);
      list.appendChild(el("li", {}, [
        el("a", {
          href: "#" + lesson.id,
          class: "nav-link" + (lesson.id === activeId ? " active" : "") + (done ? " done" : ""),
          "aria-current": lesson.id === activeId ? "page" : "false"
        }, [
          el("span", { class: "nav-num", "aria-hidden": "true", text: done ? "✓" : String(i + 1) }),
          el("span", { text: lesson.title + (done ? " (done)" : "") })
        ])
      ]));
    });

    nav.appendChild(el("h2", { class: "nav-module", text: CAPSTONE.module }));
    nav.appendChild(el("ol", { class: "nav-list" }, [el("li", {}, [
      el("a", { href: "#capstone", class: "nav-link" + (activeId === "capstone" ? " active" : "") }, [
        el("span", { class: "nav-num", "aria-hidden": "true", text: "★" }),
        el("span", { text: CAPSTONE.title })
      ])
    ])]));

    var total = LESSONS.length;
    var done = LESSONS.filter(lessonDone).length;
    $("#progress-text").textContent = done + " of " + total + " lessons complete";
    $("#progress-bar").style.width = Math.round((done / total) * 100) + "%";
    $("#progress").setAttribute("aria-valuenow", String(done));
    $("#progress").setAttribute("aria-valuemax", String(total));
  }

  /* ───────────── Pages ───────────── */
  function renderHome() {
    var main = $("#main");
    main.innerHTML = "";
    var modules = [];
    LESSONS.forEach(function (l) { if (modules.indexOf(l.module) < 0) modules.push(l.module); });
    var firstUndone = LESSONS.filter(function (l) { return !lessonDone(l); })[0] || LESSONS[0];

    main.appendChild(el("article", { class: "lesson" }, [
      el("p", { class: "eyebrow", text: "Quality Skills Lab" }),
      el("h1", { text: "Learn quality problem-solving by doing it" }),
      el("p", { class: "lead", text: "Short lessons on Root Cause Analysis, CAPA, 8D, ISO 9001 and Change Management. Each one is a few minutes of reading, then a hands-on exercise that checks your answer and explains why." }),
      el("h3", { text: "Why this order?" }),
      el("p", { text: "Root Cause Analysis is the engine. CAPA and 8D are processes that run on it. ISO 9001 is the standard that requires them. Change Management keeps your fixes from causing new problems. Each module builds on the one before." }),
      el("ol", { class: "module-list" }, modules.map(function (m) {
        var ls = LESSONS.filter(function (l) { return l.module === m; });
        var mins = ls.reduce(function (s, l) { return s + l.minutes; }, 0);
        return el("li", {}, [el("strong", { text: m }), " · " + ls.length + " lessons · about " + mins + " min"]);
      })),
      el("p", { text: "When you've finished, the capstone has us build a real 8D report builder in code together." }),
      el("a", { class: "btn primary", href: "#" + firstUndone.id, text: lessonDone(firstUndone) ? "Review lessons" : "Start: " + firstUndone.title })
    ]));
  }

  function renderLesson(lesson) {
    var idx = LESSONS.indexOf(lesson);
    var main = $("#main");
    main.innerHTML = "";

    var article = el("article", { class: "lesson" }, [
      el("p", { class: "eyebrow", text: lesson.module + " · Lesson " + (idx + 1) + " of " + LESSONS.length + " · " + lesson.minutes + " min" }),
      el("h1", { text: lesson.title }),
      el("div", { class: "content", html: lesson.body })
    ]);

    article.appendChild(el("h2", { class: "practice-heading", text: "Practice" }));
    lesson.exercises.forEach(function (ex, n) {
      article.appendChild(renderExercise(ex, n + 1, lesson.exercises.length));
    });

    var prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    article.appendChild(el("nav", { class: "pager", "aria-label": "Lesson navigation" }, [
      prev ? el("a", { class: "btn", href: "#" + prev.id, text: "← " + prev.title }) : el("span"),
      next ? el("a", { class: "btn primary", href: "#" + next.id, text: next.title + " →" })
           : el("a", { class: "btn primary", href: "#capstone", text: "Capstone →" })
    ]));

    main.appendChild(article);
  }

  function renderCapstone() {
    var main = $("#main");
    main.innerHTML = "";
    var done = LESSONS.filter(lessonDone).length;
    main.appendChild(el("article", { class: "lesson" }, [
      el("p", { class: "eyebrow", text: "Capstone" }),
      el("h1", { text: CAPSTONE.title }),
      el("p", { class: "lead", text: "Now you'll apply everything by building a tool a quality engineer would actually use. We'll write the code together, one step at a time, in this same repository." }),
      el("p", { text: "Why build it? Explaining 8D to software is a strong test of whether you understand it, because every field and rule has to be precise. You'll also end up with a portfolio piece to show clients." }),
      done < LESSONS.length
        ? el("p", { class: "note", text: "You've completed " + done + " of " + LESSONS.length + " lessons. Finishing them first will make the capstone much easier." })
        : el("p", { class: "note good", text: "All lessons complete. You're ready." }),
      el("ol", { class: "capstone-steps" }, CAPSTONE.steps.map(function (s) {
        return el("li", {}, [el("strong", { text: s.title }), el("p", { text: s.detail })]);
      })),
      el("p", { html: "To start, tell Claude: <code>Start capstone step 1</code>" })
    ]));
  }

  /* ───────────── Exercises ───────────── */
  function renderExercise(ex, n, count) {
    var box = el("section", { class: "exercise" + (progress[ex.id] ? " solved" : ""), "aria-labelledby": ex.id + "-q" });
    box.appendChild(el("p", { class: "ex-label", text: "Exercise " + n + " of " + count + (progress[ex.id] ? " · solved ✓" : "") }));
    box.appendChild(el("h3", { id: ex.id + "-q", text: ex.prompt }));

    var widget = widgets[ex.type](ex);
    box.appendChild(widget.node);

    var feedback = el("div", { class: "feedback", role: "status", "aria-live": "polite" });
    var revealBtn = el("button", { class: "btn subtle", type: "button", hidden: "hidden", text: "Show answer and why" });
    var checkBtn = el("button", { class: "btn primary", type: "button", text: "Check answer" });

    checkBtn.addEventListener("click", function () {
      var response = widget.read();
      if (response === null) {
        feedback.className = "feedback warn";
        feedback.textContent = "Answer every part first.";
        return;
      }
      var result = Grading.grade(ex, response);
      widget.mark(result, false);
      if (result.correct) {
        feedback.className = "feedback good";
        feedback.textContent = "Correct. Read the explanations below: they're where the learning is.";
        revealBtn.hidden = true;
        progress[ex.id] = true;
        saveProgress();
        box.classList.add("solved");
        renderNav(location.hash.slice(1));
      } else {
        var wrong = result.perItem.filter(function (x) { return !x; }).length;
        feedback.className = "feedback bad";
        feedback.textContent = ex.type === "choice" || ex.type === "numeric"
          ? "Not quite. Have another look and try again."
          : "Not quite: " + wrong + " " + (wrong === 1 ? "part is" : "parts are") + " wrong (marked ✗). Try again.";
        revealBtn.hidden = false;
      }
    });

    revealBtn.addEventListener("click", function () {
      widget.reveal();
      feedback.className = "feedback";
      feedback.textContent = "Here's the answer with explanations. Try this exercise again later to lock it in.";
      revealBtn.hidden = true;
    });

    box.appendChild(el("div", { class: "ex-actions" }, [checkBtn, revealBtn]));
    box.appendChild(feedback);
    return box;
  }

  function whyNode(text, ok) {
    return el("p", { class: "why " + (ok ? "ok" : "no"), text: (ok ? "✓ " : "✗ ") + text });
  }
  function clearMarks(root) {
    Array.prototype.forEach.call(root.querySelectorAll(".why, .mark"), function (n) { n.remove(); });
    Array.prototype.forEach.call(root.querySelectorAll(".is-right, .is-wrong"), function (n) { n.classList.remove("is-right", "is-wrong"); });
  }

  var widgets = {
    choice: function (ex) {
      var name = ex.id + "-opt";
      var rows = ex.options.map(function (opt, i) {
        var input = el("input", { type: "radio", name: name, value: String(i), id: name + i });
        return el("div", { class: "option" }, [el("label", { for: name + i }, [input, el("span", { text: opt.text })])]);
      });
      var node = el("div", { class: "options", role: "radiogroup" }, rows);
      return {
        node: node,
        read: function () {
          var c = node.querySelector("input:checked");
          return c ? parseInt(c.value, 10) : null;
        },
        mark: function (result, showAll) {
          clearMarks(node);
          var picked = this.read();
          rows.forEach(function (row, i) {
            var isAnswer = i === ex.answer;
            if (showAll || result.correct || i === picked) {
              row.classList.add(isAnswer ? "is-right" : "is-wrong");
              row.appendChild(whyNode(ex.options[i].why, isAnswer));
            }
          });
        },
        reveal: function () {
          node.querySelectorAll("input")[ex.answer].checked = true;
          this.mark({ correct: true }, true);
        }
      };
    },

    multi: function (ex) {
      var rows = ex.options.map(function (opt, i) {
        var id = ex.id + "-m" + i;
        return el("div", { class: "option" }, [el("label", { for: id }, [
          el("input", { type: "checkbox", id: id, value: String(i) }), el("span", { text: opt.text })
        ])]);
      });
      var node = el("div", { class: "options" }, rows);
      var inputs = function () { return node.querySelectorAll("input"); };
      return {
        node: node,
        read: function () {
          var out = [];
          Array.prototype.forEach.call(inputs(), function (inp, i) { if (inp.checked) out.push(i); });
          return out;
        },
        mark: function (result, showAll) {
          clearMarks(node);
          rows.forEach(function (row, i) {
            var ok = result.perItem[i];
            row.classList.add(ok ? "is-right" : "is-wrong");
            if (showAll || result.correct) row.appendChild(whyNode(ex.options[i].why, ex.options[i].correct));
            else row.appendChild(el("span", { class: "mark", text: ok ? " ✓" : " ✗" }));
          });
        },
        reveal: function () {
          Array.prototype.forEach.call(inputs(), function (inp, i) { inp.checked = !!ex.options[i].correct; });
          this.mark({ correct: true, perItem: ex.options.map(function () { return true; }) }, true);
        }
      };
    },

    sort: function (ex) {
      var order = Grading.shuffledIndexes(ex.items.length, ex.id);
      var selects = [];
      var rows = order.map(function (orig) {
        var sel = el("select", { "aria-label": "Category for: " + ex.items[orig].text },
          [el("option", { value: "", text: "Choose…" })].concat(ex.categories.map(function (c, ci) {
            return el("option", { value: String(ci), text: c });
          })));
        selects[orig] = sel;
        return el("div", { class: "sort-row" }, [el("span", { class: "sort-text", text: ex.items[orig].text }), sel]);
      });
      var node = el("div", { class: "sort-list" }, rows);
      return {
        node: node,
        read: function () {
          var vals = selects.map(function (s) { return s.value === "" ? null : parseInt(s.value, 10); });
          return vals.some(function (v) { return v === null; }) ? null : vals;
        },
        mark: function (result, showAll) {
          clearMarks(node);
          order.forEach(function (orig, pos) {
            var row = rows[pos], ok = result.perItem[orig];
            row.classList.add(ok ? "is-right" : "is-wrong");
            if (showAll || result.correct) row.appendChild(whyNode(ex.categories[ex.items[orig].cat] + ": " + ex.items[orig].why, true));
            else row.querySelector(".sort-text").appendChild(el("span", { class: "mark", text: ok ? " ✓" : " ✗" }));
          });
        },
        reveal: function () {
          selects.forEach(function (s, i) { s.value = String(ex.items[i].cat); });
          this.mark({ correct: true, perItem: ex.items.map(function () { return true; }) }, true);
        }
      };
    },

    order: function (ex) {
      var arrangement = Grading.shuffledIndexes(ex.items.length, ex.id);
      var node = el("ol", { class: "order-list" });
      var lastResult = null, showWhy = false;

      function move(pos, delta) {
        var to = pos + delta;
        if (to < 0 || to >= arrangement.length) return;
        var t = arrangement[pos]; arrangement[pos] = arrangement[to]; arrangement[to] = t;
        lastResult = null; showWhy = false;
        draw(to, delta);
      }

      function draw(focusPos, delta) {
        node.innerHTML = "";
        arrangement.forEach(function (orig, pos) {
          var text = ex.items[orig].text;
          var li = el("li", { class: "order-item" }, [
            el("span", { class: "order-text", text: text }),
            el("span", { class: "order-btns" }, [
              el("button", { type: "button", class: "icon-btn", "aria-label": "Move up: " + text, disabled: pos === 0 ? "disabled" : null, onclick: function () { move(pos, -1); }, text: "↑" }),
              el("button", { type: "button", class: "icon-btn", "aria-label": "Move down: " + text, disabled: pos === arrangement.length - 1 ? "disabled" : null, onclick: function () { move(pos, 1); }, text: "↓" })
            ])
          ]);
          if (lastResult) {
            var ok = lastResult.perItem[pos];
            li.classList.add(ok ? "is-right" : "is-wrong");
            if (showWhy) li.appendChild(whyNode(ex.items[orig].why, true));
            else li.querySelector(".order-text").appendChild(el("span", { class: "mark", text: ok ? " ✓" : " ✗" }));
          }
          node.appendChild(li);
        });
        // Keep keyboard focus on the item that moved, so repeated moves are easy.
        if (typeof focusPos === "number") {
          var btns = node.children[focusPos].querySelectorAll("button");
          var target = delta < 0 ? btns[0] : btns[1];
          if (target.disabled) target = delta < 0 ? btns[1] : btns[0];
          target.focus();
        }
      }
      draw();

      return {
        node: node,
        read: function () { return arrangement.slice(); },
        mark: function (result, all) { lastResult = result; showWhy = all || result.correct; draw(); },
        reveal: function () {
          arrangement = ex.items.map(function (_, i) { return i; });
          lastResult = { correct: true, perItem: arrangement.map(function () { return true; }) };
          showWhy = true;
          draw();
        }
      };
    },

    numeric: function (ex) {
      var id = ex.id + "-num";
      var input = el("input", { type: "text", inputmode: "decimal", id: id, class: "num-input", autocomplete: "off" });
      var node = el("div", { class: "numeric" }, [
        el("label", { for: id, class: "sr-only", text: "Your answer" }), input,
        ex.unit ? el("span", { class: "unit", text: ex.unit }) : null
      ]);
      return {
        node: node,
        read: function () { return input.value.trim() === "" ? null : input.value; },
        mark: function (result, showAll) {
          clearMarks(node);
          node.classList.add(result.correct ? "is-right" : "is-wrong");
          if (result.correct || showAll) node.appendChild(whyNode(ex.why, true));
        },
        reveal: function () { input.value = String(ex.answer); this.mark({ correct: true }, true); }
      };
    }
  };

  /* ───────────── Routing ───────────── */
  function route() {
    var id = location.hash.slice(1);
    var lesson = LESSONS.filter(function (l) { return l.id === id; })[0];
    if (lesson) renderLesson(lesson);
    else if (id === "capstone") renderCapstone();
    else renderHome();
    renderNav(id);
    document.body.classList.remove("nav-open");
    window.scrollTo(0, 0);
    var h1 = $("#main h1");
    if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("#menu-btn").addEventListener("click", function () { document.body.classList.toggle("nav-open"); });
    $("#reset-btn").addEventListener("click", function () {
      if (confirm("Reset all progress? This can't be undone.")) {
        progress = {}; saveProgress(); route();
      }
    });
    window.addEventListener("hashchange", route);
    route();
  });
})();
