(function (global) {
  "use strict";

  var NS = (global.HM4MINT = global.HM4MINT || {});
  var PART_KEYS = ["part1", "part2", "part3b"];

  var ui = {
    filter: "all", // all | open | done | flagged
    search: "",
    csFilter: "all", // all | part1 | part2 | part3b | exam | open
    csSearch: "",
    labMode: "matrix", // matrix | complex | gram | series
    labParams: {
      matrix: { a: 1.4, b: 0.6, c: 0.3, d: 1.1 },
      complex: { re: 1.5, im: 1.2, n: 4 },
      gram: { v1x: 1.8, v1y: 0.6, v2x: 0.8, v2y: 1.7 },
      series: { mode: "geom", q: 0.65, n: 18 }
    },
    collapsedZps: {},
    openDrawers: {},
    openNotes: {},
    confirmReset: false,
    mobileNavOpen: false,
    toast: ""
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgIcon(name) {
    var map = {
      sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
      moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
      search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
      flag: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
      note: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      video: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
      ext: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
      chevron: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
      download: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      upload: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
      menu: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>'
    };
    return map[name] || "";
  }

  function computePartStats(partKey, state) {
    var part = NS.parts[partKey];
    var totalTasks = 0;
    var doneTasks = 0;
    var flaggedTasks = 0;
    var totalVideos = 0;
    var doneVideos = 0;
    var seenVideos = {};

    part.zps.forEach(function (zp) {
      zp.tasks.forEach(function (t) {
        if (!t.isExtra) {
          totalTasks += 1;
          if (state.tasks[t.id]) doneTasks += 1;
          if (state.flags[t.id]) flaggedTasks += 1;
        }
        (t.videos || []).forEach(function (v) {
          if (!seenVideos[v.id]) {
            seenVideos[v.id] = true;
            totalVideos += 1;
            if (state.videos[v.id]) doneVideos += 1;
          }
        });
      });
    });

    var pct = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
    var targetCount = Math.ceil(totalTasks * (part.thresholdPct / 100));
    var remainingTo80 = Math.max(0, targetCount - doneTasks);

    return {
      totalTasks: totalTasks,
      doneTasks: doneTasks,
      flaggedTasks: flaggedTasks,
      totalVideos: totalVideos,
      doneVideos: doneVideos,
      pct: pct,
      targetCount: targetCount,
      remainingTo80: remainingTo80,
      qualified: pct >= part.thresholdPct
    };
  }

  function computeOverallStats(state) {
    var res = { totalTasks: 0, doneTasks: 0, totalVideos: 0, doneVideos: 0, qualifiedParts: 0, byPart: {} };
    PART_KEYS.forEach(function (k) {
      var st = computePartStats(k, state);
      res.byPart[k] = st;
      res.totalTasks += st.totalTasks;
      res.doneTasks += st.doneTasks;
      res.totalVideos += st.totalVideos;
      res.doneVideos += st.doneVideos;
      if (st.qualified) res.qualifiedParts += 1;
    });
    res.pct = res.totalTasks > 0 ? Math.round((res.doneTasks / res.totalTasks) * 100) : 0;
    return res;
  }

  function daysUntil(dateStr) {
    var target = new Date(dateStr + "T00:00:00");
    if (isNaN(target.getTime())) return null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.ceil((target.getTime() - today.getTime()) / 86400000);
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
  }

  function renderSidebar(state, stats) {
    var activeTab = state.settings.activeTab;
    var activePart = state.settings.activePart;
    var theme = state.settings.theme;
    var examDays = daysUntil(state.settings.examDate);

    var partsHtml = PART_KEYS.map(function (k) {
      var p = NS.parts[k];
      var st = stats.byPart[k];
      var isActive = activeTab === "workspace" && activePart === k;
      return (
        '<button type="button" class="nav-item ' +
        (isActive ? "active" : "") +
        '" data-action="select-part" data-part="' +
        k +
        '">' +
        '<span class="nav-item-main"><span class="nav-dot ' +
        (st.qualified ? "ok" : "") +
        '"></span><span>' +
        esc(p.short) +
        "</span></span>" +
        '<span class="nav-meta ' +
        (st.qualified ? "ok" : "") +
        '">' +
        st.pct +
        "%</span>" +
        "</button>"
      );
    }).join("");

    var tools = [
      { id: "plan", label: "Lernplan & Fristen", meta: examDays !== null ? examDays + " d" : "–" },
      {
        id: "cheatsheet",
        label: "Spickzettel (A4)",
        meta: Object.keys(state.cheatsheetCopied).length + "/" + NS.cheatsheet.length
      },
      { id: "lab", label: "Mathe-Labor", meta: "4 Plots" },
      {
        id: "sync",
        label: "Synchronisierung",
        meta: NS.sync && NS.sync.getStatus().connected ? "Aktiv" : "Aus",
        ok: !!(NS.sync && NS.sync.getStatus().connected)
      }
    ];

    var toolsHtml = tools
      .map(function (t) {
        return (
          '<button type="button" class="nav-item ' +
          (activeTab === t.id ? "active" : "") +
          '" data-action="set-tab" data-tab="' +
          t.id +
          '">' +
          '<span>' +
          esc(t.label) +
          "</span>" +
          '<span class="nav-meta ' +
          (t.ok ? "ok" : "") +
          '">' +
          esc(t.meta) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    var resetRow = ui.confirmReset
      ? '<div class="confirm-inline"><span>Fortschritt löschen?</span><span>' +
        '<button type="button" class="util-btn danger" data-action="confirm-reset">Ja</button>' +
        '<button type="button" class="util-btn" data-action="cancel-reset">Abbrechen</button>' +
        "</span></div>"
      : '<div class="util-row">' +
        '<button type="button" class="util-btn" data-action="toggle-theme">' +
        svgIcon(theme === "dark" ? "sun" : "moon") +
        (theme === "dark" ? " Hell" : " Dunkel") +
        "</button>" +
        '<button type="button" class="util-btn danger" data-action="ask-reset">Zurücksetzen</button>' +
        "</div>";

    return (
      '<aside class="sidebar ' +
      (ui.mobileNavOpen ? "open" : "") +
      '">' +
      '<div>' +
      '<div class="brand"><h1 class="brand-name">HM4mint · 3b</h1><span class="brand-term num">' +
      stats.pct +
      "%</span></div>" +
      '<p class="brand-sub">Lineare Algebra</p>' +
      "</div>" +
      '<nav class="nav-section" aria-label="Kursteile">' +
      '<div class="nav-heading">Kursteile (80 %-Hürde)</div>' +
      partsHtml +
      "</nav>" +
      '<nav class="nav-section" aria-label="Werkzeuge">' +
      '<div class="nav-heading">Werkzeuge</div>' +
      toolsHtml +
      "</nav>" +
      '<div class="sidebar-footer">' +
      '<div class="util-row">' +
      '<button type="button" class="util-btn" data-action="export-json">' +
      svgIcon("upload") +
      " Export</button>" +
      '<label class="util-btn">' +
      svgIcon("download") +
      ' Import<input type="file" accept="application/json,.json" data-action="import-json" style="display:none" /></label>' +
      "</div>" +
      resetRow +
      (ui.toast ? '<div class="toast-inline">' + esc(ui.toast) + "</div>" : "") +
      "</div>" +
      "</aside>"
    );
  }

  function renderWorkspace(state, stats) {
    var partKey = state.settings.activePart;
    var part = NS.parts[partKey];
    var st = stats.byPart[partKey];
    var q = ui.search.trim().toLowerCase();

    var statusText = st.qualified
      ? '<span class="status-ok">80 %-Zulassung erreicht</span>'
      : 'Noch <strong class="num">' + st.remainingTo80 + "</strong> bis zur 80 %-Zulassung";

    var header =
      '<header class="page-header">' +
      '<div class="page-header-top">' +
      '<div><h2 class="page-title">' +
      esc(part.title) +
      '</h2><p class="page-subtitle">' +
      esc(part.subtitle) +
      "</p></div>" +
      '<a class="ext-link" href="' +
      esc(part.overviewUrl) +
      '" target="_blank" rel="noopener">HM4mint ZP-Übersicht ' +
      svgIcon("ext") +
      "</a>" +
      "</div>" +
      '<div class="status-strip">' +
      '<div class="progress-inline" title="80 %-Grenze markiert">' +
      '<div class="progress-inline-fill ' +
      (st.qualified ? "ok" : "") +
      '" style="width:' +
      Math.min(100, st.pct) +
      '%"></div>' +
      '<div class="progress-inline-mark"></div>' +
      "</div>" +
      '<span class="num"><strong>' +
      st.doneTasks +
      " / " +
      st.totalTasks +
      "</strong> Aufgaben (" +
      st.pct +
      " %)</span>" +
      '<span class="sep">·</span>' +
      "<span>" +
      statusText +
      "</span>" +
      '<span class="sep">·</span>' +
      '<span class="num">Videos: ' +
      st.doneVideos +
      " / " +
      st.totalVideos +
      "</span>" +
      "</div>" +
      "</header>";

    var filters = [
      { id: "all", label: "Alle" },
      { id: "open", label: "Offen" },
      { id: "done", label: "Erledigt" },
      { id: "flagged", label: "Wiederholen" + (st.flaggedTasks ? " (" + st.flaggedTasks + ")" : "") }
    ];

    var filterBar =
      '<div class="filter-bar">' +
      '<div class="tab-strip">' +
      filters
        .map(function (f) {
          return (
            '<button type="button" class="tab-btn ' +
            (ui.filter === f.id ? "active" : "") +
            '" data-action="set-filter" data-filter="' +
            f.id +
            '">' +
            esc(f.label) +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="search-box">' +
      '<span class="search-ic">' +
      svgIcon("search") +
      "</span>" +
      '<input id="workspace-search" type="search" placeholder="Aufgabe oder Video suchen…" value="' +
      esc(ui.search) +
      '" data-action="search-workspace" />' +
      "<kbd>/</kbd>" +
      "</div>" +
      "</div>";

    var groupsHtml = part.zps
      .map(function (zp) {
        var realTasks = zp.tasks.filter(function (t) {
          return !t.isExtra;
        });
        var doneCount = realTasks.filter(function (t) {
          return !!state.tasks[t.id];
        }).length;
        var zpPct = realTasks.length > 0 ? Math.round((doneCount / realTasks.length) * 100) : 0;

        var filtered = zp.tasks.filter(function (t) {
          var isDone = !!state.tasks[t.id];
          var isFlag = !!state.flags[t.id];
          if (ui.filter === "open" && (isDone || t.isExtra)) return false;
          if (ui.filter === "done" && !isDone) return false;
          if (ui.filter === "flagged" && !isFlag) return false;
          if (q) {
            var hay = (t.name + " " + (t.note || "") + " " + (state.notes[t.id] || "")).toLowerCase();
            var vidMatch = (t.videos || []).some(function (v) {
              return (v.title + " " + v.ch).toLowerCase().indexOf(q) !== -1;
            });
            if (hay.indexOf(q) === -1 && !vidMatch) return false;
          }
          return true;
        });

        if (filtered.length === 0) return "";
        var collapsed = !!ui.collapsedZps[zp.id];

        var rowsHtml = filtered
          .map(function (t) {
            var isDone = !!state.tasks[t.id];
            var isFlag = !!state.flags[t.id];
            var noteText = state.notes[t.id] || "";
            var videos = t.videos || [];
            var vDone = videos.filter(function (v) {
              return !!state.videos[v.id];
            }).length;
            var allWatched = videos.length > 0 && vDone === videos.length;
            var drawerOpen = !!ui.openDrawers[t.id];
            var noteOpen = !!ui.openNotes[t.id] || !!noteText;

            var coursesLinks = (t.courses || [])
              .map(function (c) {
                return (
                  '<a class="ghost-link" href="' +
                  esc(c.url) +
                  '" target="_blank" rel="noopener">' +
                  esc(c.label) +
                  " " +
                  svgIcon("ext") +
                  "</a>"
                );
              })
              .join("");

            var videoListHtml = "";
            if (drawerOpen && videos.length > 0) {
              videoListHtml =
                '<div class="video-list">' +
                '<div class="video-list-head">' +
                '<span class="num">Zugeordnete Videos (' +
                vDone +
                " / " +
                videos.length +
                ")</span>" +
                '<button type="button" class="text-action" data-action="mark-task-videos" data-task="' +
                esc(t.id) +
                '" data-val="' +
                (allWatched ? "0" : "1") +
                '">' +
                (allWatched ? "Alle abwählen" : "Alle als gesehen markieren") +
                "</button>" +
                "</div>" +
                videos
                  .map(function (v) {
                    var vd = !!state.videos[v.id];
                    return (
                      '<div class="video-row ' +
                      (vd ? "done" : "") +
                      '">' +
                      '<label class="video-left">' +
                      '<input class="chk" type="checkbox" ' +
                      (vd ? "checked" : "") +
                      ' data-action="toggle-video" data-video="' +
                      esc(v.id) +
                      '" />' +
                      '<span class="video-ch mono">' +
                      esc(v.ch) +
                      "</span>" +
                      '<span class="video-name">' +
                      esc(v.title) +
                      "</span>" +
                      "</label>" +
                      '<a class="ghost-link" href="' +
                      esc(v.url) +
                      '" target="_blank" rel="noopener">' +
                      esc(v.src) +
                      " " +
                      svgIcon("ext") +
                      "</a>" +
                      "</div>"
                    );
                  })
                  .join("") +
                "</div>";
            }

            return (
              '<div class="task-row ' +
              (isDone ? "done" : "") +
              '">' +
              '<div class="task-main">' +
              (t.isExtra
                ? '<div class="task-left"><span class="extra-tag">Zusatz</span><div class="task-text-col"><span class="task-title">' +
                  esc(t.name) +
                  "</span>" +
                  (t.note ? '<span class="task-sub">' + esc(t.note) + "</span>" : "") +
                  "</div></div>"
                : '<label class="task-left">' +
                  '<input class="chk" type="checkbox" ' +
                  (isDone ? "checked" : "") +
                  ' data-action="toggle-task" data-task="' +
                  esc(t.id) +
                  '" />' +
                  '<div class="task-text-col"><span class="task-title">' +
                  esc(t.name) +
                  "</span>" +
                  (t.note ? '<span class="task-sub">' + esc(t.note) + "</span>" : "") +
                  "</div></label>") +
              '<div class="task-actions">' +
              (videos.length > 0
                ? '<button type="button" class="ghost-btn num ' +
                  (drawerOpen ? "active-drawer" : allWatched ? "all-watched" : "") +
                  '" data-action="toggle-drawer" data-task="' +
                  esc(t.id) +
                  '" title="Videos anzeigen">' +
                  svgIcon("video") +
                  " " +
                  vDone +
                  "/" +
                  videos.length +
                  "</button>"
                : "") +
              (t.url
                ? '<a class="ghost-link" href="' +
                  esc(t.url) +
                  '" target="_blank" rel="noopener">Aufgabe ' +
                  svgIcon("ext") +
                  "</a>"
                : "") +
              coursesLinks +
              (!t.isExtra
                ? '<button type="button" class="ghost-btn ' +
                  (isFlag ? "flagged" : "") +
                  '" data-action="toggle-flag" data-task="' +
                  esc(t.id) +
                  '" title="Zum Wiederholen markieren">' +
                  svgIcon("flag") +
                  "</button>"
                : "") +
              '<button type="button" class="ghost-btn ' +
              (noteText ? "has-note" : "") +
              '" data-action="toggle-note" data-task="' +
              esc(t.id) +
              '" title="Eigene Notiz">' +
              svgIcon("note") +
              "</button>" +
              "</div>" +
              "</div>" +
              (noteOpen
                ? '<div class="note-area"><textarea placeholder="Eigene Notiz, Rechenweg oder Stolperstein…" data-action="edit-note" data-task="' +
                  esc(t.id) +
                  '">' +
                  esc(noteText) +
                  "</textarea></div>"
                : "") +
              videoListHtml +
              "</div>"
            );
          })
          .join("");

        var cleanZpTitle = String(zp.title || "").replace(/^Zwischenpr(?:ü|ue)fung\s+[\w.]+:\s*/i, "");
        var showChapters = zp.chapters && cleanZpTitle.toLowerCase().indexOf("kapitel") === -1;

        return (
          '<section class="zp-group ' +
          (collapsed ? "collapsed" : "") +
          '">' +
          '<div class="zp-head" data-action="toggle-zp" data-zp="' +
          esc(zp.id) +
          '">' +
          '<div class="zp-head-left">' +
          '<span class="zp-chevron">' +
          svgIcon("chevron") +
          "</span>" +
          '<span class="zp-code mono">' +
          esc(zp.short) +
          "</span>" +
          '<h3 class="zp-name">' +
          esc(cleanZpTitle) +
          "</h3>" +
          (showChapters ? '<span class="zp-chapters">' + esc(zp.chapters) + "</span>" : "") +
          "</div>" +
          '<div class="zp-head-right">' +
          '<div class="zp-mini-bar"><div class="zp-mini-fill ' +
          (zpPct >= 80 ? "ok" : "") +
          '" style="width:' +
          zpPct +
          '%"></div></div>' +
          '<span class="zp-count num">' +
          doneCount +
          " / " +
          realTasks.length +
          "</span>" +
          "</div>" +
          "</div>" +
          (collapsed ? "" : '<div class="task-list">' + rowsHtml + "</div>") +
          "</section>"
        );
      })
      .filter(Boolean)
      .join("");

    return header + filterBar + (groupsHtml || '<div class="empty-state">Keine Aufgaben für diesen Filter gefunden.</div>');
  }

  function renderPlan(state, stats) {
    var regDays = daysUntil(state.settings.registrationDeadline);
    var examDays = daysUntil(state.settings.examDate);
    var weeksToReg = Math.max(1, (regDays || 1) / 7);
    var weeksToExam = Math.max(1, (examDays || 1) / 7);

    var remaining80Total = PART_KEYS.reduce(function (acc, k) {
      return acc + stats.byPart[k].remainingTo80;
    }, 0);
    var remainingAllTotal = stats.totalTasks - stats.doneTasks;

    var rows = PART_KEYS.map(function (k) {
      var p = NS.parts[k];
      var st = stats.byPart[k];
      var perWeek = (st.remainingTo80 / weeksToReg).toFixed(1);
      return (
        "<tr>" +
        "<td><strong>" +
        esc(p.short) +
        "</strong> · " +
        esc(p.title) +
        "</td>" +
        '<td class="num">' +
        st.doneTasks +
        " / " +
        st.totalTasks +
        " (" +
        st.pct +
        " %)</td>" +
        '<td class="num">' +
        st.targetCount +
        " Aufgaben</td>" +
        '<td class="num">' +
        (st.qualified ? "0" : st.remainingTo80) +
        "</td>" +
        '<td class="num">' +
        (st.qualified ? "–" : perWeek + " / Woche") +
        "</td>" +
        '<td class="' +
        (st.qualified ? "status-ok" : "") +
        '">' +
        (st.qualified ? "Zulassung erreicht" : "In Arbeit") +
        "</td>" +
        "</tr>"
      );
    }).join("");

    return (
      '<header class="page-header">' +
      '<div class="page-header-top"><div><h2 class="page-title">Lernplan & Prüfungstermine</h2>' +
      '<p class="page-subtitle">Fristen und benötigtes Wochenpensum für die 80 %-Zulassung in allen drei Kursteilen (Vertiefung 3b).</p></div></div>' +
      "</header>" +
      '<div class="plan-section">' +
      '<div class="date-controls">' +
      '<label class="field">Anmeldeschluss Zulassung (' +
      (regDays !== null ? regDays + " Tage" : "–") +
      ')<input type="date" value="' +
      esc(state.settings.registrationDeadline) +
      '" data-action="set-date" data-field="registrationDeadline" /></label>' +
      '<label class="field">Klausurtermin HM1 + 3b (' +
      (examDays !== null ? examDays + " Tage" : "–") +
      ')<input type="date" value="' +
      esc(state.settings.examDate) +
      '" data-action="set-date" data-field="examDate" /></label>' +
      "</div>" +
      '<table class="data-table">' +
      '<thead><tr><th>Kursteil</th><th class="num">Aktueller Stand</th><th class="num">80 %-Ziel</th><th class="num">Fehlend (80 %)</th><th class="num">Tempo bis Anmeldung</th><th>Status</th></tr></thead>' +
      "<tbody>" +
      rows +
      "</tbody>" +
      "<tfoot><tr>" +
      "<td>Gesamt</td>" +
      '<td class="num">' +
      stats.doneTasks +
      " / " +
      stats.totalTasks +
      " (" +
      stats.pct +
      " %)</td>" +
      '<td class="num">' +
      (stats.doneTasks + remaining80Total) +
      " Aufgaben</td>" +
      '<td class="num">' +
      remaining80Total +
      "</td>" +
      '<td class="num">' +
      (remaining80Total / weeksToReg).toFixed(1) +
      " / Woche</td>" +
      '<td class="num">Alle offenen bis Klausur: ' +
      (remainingAllTotal / weeksToExam).toFixed(1) +
      " / Wo.</td>" +
      "</tr></tfoot>" +
      "</table>" +
      '<div class="exam-note">' +
      "<strong>Erlaubte Klausurhilfsmittel (HM4mint 3b):</strong> Ein beidseitig handgeschriebenes DIN-A4-Blatt. Taschenrechner, Formelsammlungen und elektronische Hilfsmittel sind nicht zugelassen." +
      "</div>" +
      "</div>"
    );
  }

  function renderCheatsheet(state) {
    var q = ui.csSearch.trim().toLowerCase();
    var copiedCount = Object.keys(state.cheatsheetCopied).length;

    var filters = [
      { id: "all", label: "Alle (16)" },
      { id: "part1", label: "Teil 1" },
      { id: "part2", label: "Teil 2" },
      { id: "part3b", label: "Teil 3b" },
      { id: "exam", label: "Klausur" },
      { id: "open", label: "Noch abschreiben" }
    ];

    var items = NS.cheatsheet.filter(function (box) {
      var isCopied = !!state.cheatsheetCopied[box.id];
      if (ui.csFilter === "open" && isCopied) return false;
      if (ui.csFilter !== "all" && ui.csFilter !== "open" && box.part !== ui.csFilter) return false;
      if (q && (box.title + " " + box.html).toLowerCase().indexOf(q) === -1) return false;
      return true;
    });

    var grid = items
      .map(function (box) {
        var isCopied = !!state.cheatsheetCopied[box.id];
        return (
          '<article class="cs-item ' +
          (isCopied ? "copied" : "") +
          '">' +
          '<div class="cs-item-head">' +
          '<div><h3 class="cs-title"><span class="mono" style="color:var(--text-muted);margin-right:6px">' +
          String(box.num).padStart(2, "0") +
          "</span>" +
          esc(box.title) +
          '</h3><span class="cs-part">' +
          esc(box.partLabel) +
          "</span></div>" +
          '<label class="cs-check-wrap">' +
          '<input class="chk" type="checkbox" ' +
          (isCopied ? "checked" : "") +
          ' data-action="toggle-cs" data-box="' +
          esc(box.id) +
          '" /> Auf A4</label>' +
          "</div>" +
          '<div class="cs-body">' +
          box.html +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<header class="page-header">' +
      '<div class="page-header-top"><div><h2 class="page-title">Spickzettel-Vorlage (DIN A4)</h2>' +
      '<p class="page-subtitle">Alle 16 Formelblöcke zum handschriftlichen Übertragen auf dein Prüfungsblatt. Bereits übertragene Blöcke abblenden.</p></div>' +
      '<span class="num" style="font-size:13px;color:var(--text-secondary)"><strong>' +
      copiedCount +
      " / " +
      NS.cheatsheet.length +
      "</strong> übertragen</span></div>" +
      "</header>" +
      '<div class="filter-bar">' +
      '<div class="tab-strip">' +
      filters
        .map(function (f) {
          return (
            '<button type="button" class="tab-btn ' +
            (ui.csFilter === f.id ? "active" : "") +
            '" data-action="set-cs-filter" data-filter="' +
            f.id +
            '">' +
            esc(f.label) +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="search-box"><span class="search-ic">' +
      svgIcon("search") +
      '</span><input type="search" placeholder="Formel oder Satz suchen…" value="' +
      esc(ui.csSearch) +
      '" data-action="search-cs" /></div>' +
      "</div>" +
      (grid ? '<section class="cs-grid">' + grid + "</section>" : '<div class="empty-state">Keine Formelblöcke für diesen Filter gefunden.</div>')
    );
  }

  function sliderHtml(lab, key, label, min, max, step, val) {
    return (
      '<label class="slider-field">' +
      '<span class="slider-head"><span>' +
      label +
      '</span><span class="mono" id="val-' +
      lab +
      "-" +
      key +
      '">' +
      val +
      "</span></span>" +
      '<input type="range" min="' +
      min +
      '" max="' +
      max +
      '" step="' +
      step +
      '" value="' +
      val +
      '" data-action="lab-param" data-lab="' +
      lab +
      '" data-key="' +
      key +
      '" />' +
      "</label>"
    );
  }

  function renderLab() {
    var mode = ui.labMode;
    var p = ui.labParams[mode];

    var tabs = [
      { id: "matrix", label: "2×2-Matrix & Eigenwerte" },
      { id: "complex", label: "Komplexe Wurzeln" },
      { id: "gram", label: "Gram-Schmidt (ℝ²)" },
      { id: "series", label: "Reihen & Partialsummen" }
    ]
      .map(function (t) {
        return (
          '<button type="button" class="tab-btn ' +
          (mode === t.id ? "active" : "") +
          '" data-action="set-lab" data-lab="' +
          t.id +
          '">' +
          t.label +
          "</button>"
        );
      })
      .join("");

    var controls = "";
    if (mode === "matrix") {
      controls =
        '<div class="preset-row">' +
        '<button type="button" class="preset-btn" data-action="matrix-preset" data-preset="rot">Drehung 45°</button>' +
        '<button type="button" class="preset-btn" data-action="matrix-preset" data-preset="shear">Scherung</button>' +
        '<button type="button" class="preset-btn" data-action="matrix-preset" data-preset="proj">Projektion</button>' +
        '<button type="button" class="preset-btn" data-action="matrix-preset" data-preset="sym">Symmetrisch</button>' +
        "</div>" +
        sliderHtml("matrix", "a", "a₁₁", -2, 2, 0.1, p.a) +
        sliderHtml("matrix", "b", "a₁₂", -2, 2, 0.1, p.b) +
        sliderHtml("matrix", "c", "a₂₁", -2, 2, 0.1, p.c) +
        sliderHtml("matrix", "d", "a₂₂", -2, 2, 0.1, p.d);
    } else if (mode === "complex") {
      controls =
        sliderHtml("complex", "re", "Re(z)", -2.5, 2.5, 0.1, p.re) +
        sliderHtml("complex", "im", "Im(z)", -2.5, 2.5, 0.1, p.im) +
        sliderHtml("complex", "n", "Wurzelgrad n", 2, 8, 1, p.n);
    } else if (mode === "gram") {
      controls =
        sliderHtml("gram", "v1x", "v₁ (x)", -2.5, 2.5, 0.1, p.v1x) +
        sliderHtml("gram", "v1y", "v₁ (y)", -2.5, 2.5, 0.1, p.v1y) +
        sliderHtml("gram", "v2x", "v₂ (x)", -2.5, 2.5, 0.1, p.v2x) +
        sliderHtml("gram", "v2y", "v₂ (y)", -2.5, 2.5, 0.1, p.v2y);
    } else {
      controls =
        '<label class="field">Reihentyp<select data-action="lab-param" data-lab="series" data-key="mode">' +
        '<option value="geom" ' +
        (p.mode === "geom" ? "selected" : "") +
        ">Geometrische Reihe ∑ qᵏ</option>" +
        '<option value="alt" ' +
        (p.mode === "alt" ? "selected" : "") +
        ">Alternierende harmonische Reihe</option>" +
        '<option value="p" ' +
        (p.mode === "p" ? "selected" : "") +
        ">p-Reihe ∑ 1 / kᵖ</option>" +
        "</select></label>" +
        sliderHtml("series", "q", p.mode === "p" ? "Exponent p" : "Faktor q", p.mode === "p" ? 0.4 : -1.1, p.mode === "p" ? 2.5 : 1.1, 0.05, p.q) +
        sliderHtml("series", "n", "Partialsummen N", 4, 40, 1, p.n);
    }

    return (
      '<header class="page-header">' +
      '<div class="page-header-top"><div><h2 class="page-title">Mathe-Labor</h2>' +
      '<p class="page-subtitle">Interaktive Plots zu Kernkonzepten aus Teil 1, Teil 2 und Vertiefung 3b.</p></div></div>' +
      "</header>" +
      '<div class="filter-bar"><div class="tab-strip">' +
      tabs +
      "</div></div>" +
      '<div class="lab-wrap">' +
      '<canvas id="lab-canvas" class="lab-canvas"></canvas>' +
      '<div class="lab-controls">' +
      controls +
      '<table id="lab-readout" class="readout-table"></table>' +
      "</div>" +
      "</div>"
    );
  }

  function paintActiveLab() {
    var canvas = document.getElementById("lab-canvas");
    var readout = document.getElementById("lab-readout");
    if (!canvas || !readout || !NS.visualizers) return;

    var mode = ui.labMode;
    var p = ui.labParams[mode];
    var res;
    if (mode === "matrix") {
      res = NS.visualizers.renderMatrixLab(canvas, p);
      if (res) {
        readout.innerHTML =
          '<tr><td>Determinante det(A)</td><td class="mono">' +
          res.det +
          "</td></tr>" +
          '<tr><td>Spur tr(A) · Rang</td><td class="mono">' +
          res.trace +
          " · Rang " +
          res.rank +
          "</td></tr>" +
          '<tr><td>Eigenwerte</td><td class="mono">' +
          esc(res.eigenInfo) +
          "</td></tr>";
      }
    } else if (mode === "complex") {
      res = NS.visualizers.renderComplexLab(canvas, p);
      if (res) {
        readout.innerHTML =
          '<tr><td>Betrag |z|</td><td class="mono">' +
          res.r +
          "</td></tr>" +
          '<tr><td>Argument φ</td><td class="mono">' +
          res.phiRad +
          " rad (" +
          res.phiDeg +
          ")</td></tr>" +
          '<tr><td>Wurzelradius |wₖ|</td><td class="mono">' +
          res.rootRadius +
          "</td></tr>";
      }
    } else if (mode === "gram") {
      res = NS.visualizers.renderGramSchmidtLab(canvas, p);
      if (res) {
        readout.innerHTML =
          "<tr><td>Status</td><td>" +
          esc(res.status) +
          "</td></tr>" +
          '<tr><td>q₁</td><td class="mono">' +
          esc(res.q1 || "–") +
          "</td></tr>" +
          '<tr><td>q₂ · ⟨q₁, q₂⟩</td><td class="mono">' +
          esc((res.q2 || "–") + " · " + res.dot) +
          "</td></tr>";
      }
    } else {
      res = NS.visualizers.renderSeriesLab(canvas, p);
      if (res) {
        readout.innerHTML =
          '<tr><td>Partialsumme Sₙ</td><td class="mono">' +
          res.partialSum +
          "</td></tr>" +
          "<tr><td>Konvergenz</td><td>" +
          esc(res.limitText) +
          "</td></tr>";
      }
    }
  }

  function renderSync() {
    var st = NS.sync ? NS.sync.getStatus() : { connected: false, busy: false, error: "", info: "", lastSyncAt: "" };
    var lastText = st.lastSyncAt ? new Date(st.lastSyncAt).toLocaleString("de-DE") : "Noch nicht synchronisiert";

    var body = "";
    if (st.connected) {
      body =
        '<table class="readout-table">' +
        '<tr><td>Status</td><td class="status-ok">Verbunden (privates GitHub Gist)</td></tr>' +
        '<tr><td>Gist-ID</td><td class="mono">' +
        esc(st.gistId) +
        "</td></tr>" +
        '<tr><td>Letzter Abgleich</td><td class="num">' +
        esc(lastText) +
        "</td></tr>" +
        "</table>" +
        '<div class="sync-form">' +
        '<button type="button" class="btn-primary" data-action="sync-now" ' +
        (st.busy ? "disabled" : "") +
        ">" +
        (st.busy ? "Synchronisiere…" : "Jetzt synchronisieren") +
        "</button>" +
        '<button type="button" class="btn-secondary" data-action="sync-disconnect" ' +
        (st.busy ? "disabled" : "") +
        ">Trennen</button>" +
        "</div>";
    } else {
      body =
        '<ol class="sync-steps">' +
        '<li>Öffne auf GitHub die <a href="https://github.com/settings/tokens/new?scopes=gist&description=HM4mint%203b%20Sync" target="_blank" rel="noopener">Token-Erstellung mit aktiviertem <strong>gist</strong>-Recht</a> und klicke auf „Generate token“.</li>' +
        "<li>Kopiere das erzeugte Token (beginnt mit <code class=\"mono\">ghp_…</code>) und füge es unten ein.</li>" +
        "<li>Wiederhole Schritt 2 einmalig auf deinem Android-Gerät mit demselben Token — dein privates Gist wird automatisch erkannt und zusammengeführt.</li>" +
        "</ol>" +
        '<div class="sync-form">' +
        '<label class="field">GitHub Personal Access Token (nur Scope: gist)<input id="sync-token-input" type="password" autocomplete="off" placeholder="ghp_…" /></label>' +
        '<button type="button" class="btn-primary" data-action="sync-connect" ' +
        (st.busy ? "disabled" : "") +
        ">" +
        (st.busy ? "Verbinde…" : "Verbinden & synchronisieren") +
        "</button>" +
        "</div>";
    }

    return (
      '<header class="page-header">' +
      '<div class="page-header-top"><div><h2 class="page-title">Synchronisierung (PC & Android)</h2>' +
      '<p class="page-subtitle">Gleicht deinen Lernstand, Notizen und Spickzettel-Haken automatisch über ein privates GitHub Gist zwischen Geräten ab.</p></div></div>' +
      "</header>" +
      '<div class="sync-section">' +
      body +
      (st.error ? '<p class="sync-msg err">' + esc(st.error) + "</p>" : "") +
      (st.info ? '<p class="sync-msg ok">' + esc(st.info) + "</p>" : "") +
      '<div class="exam-note"><strong>Datenschutz:</strong> Dein Token wird ausschließlich lokal im Browser dieses Geräts gespeichert und niemals in Backups exportiert oder ins Repository hochgeladen.</div>' +
      "</div>"
    );
  }

  function render() {
    var root = document.getElementById("app");
    if (!root) return;
    var state = NS.store.getState();
    applyTheme(state.settings.theme);
    var stats = computeOverallStats(state);

    var mainContent = "";
    if (state.settings.activeTab === "workspace") mainContent = renderWorkspace(state, stats);
    else if (state.settings.activeTab === "plan") mainContent = renderPlan(state, stats);
    else if (state.settings.activeTab === "cheatsheet") mainContent = renderCheatsheet(state);
    else if (state.settings.activeTab === "sync") mainContent = renderSync();
    else mainContent = renderLab();

    root.innerHTML =
      '<div class="mobile-bar">' +
      '<button type="button" class="util-btn" data-action="toggle-mobile-nav">' +
      svgIcon("menu") +
      " Menü</button>" +
      "<strong>HM4mint · 3b</strong>" +
      '<button type="button" class="util-btn" data-action="toggle-theme">' +
      svgIcon(state.settings.theme === "dark" ? "sun" : "moon") +
      "</button>" +
      "</div>" +
      '<div class="app-shell">' +
      renderSidebar(state, stats) +
      '<main class="main">' +
      mainContent +
      "</main>" +
      "</div>";

    if (state.settings.activeTab === "lab") {
      paintActiveLab();
    }
  }

  function bindEvents() {
    var root = document.getElementById("app");
    if (!root) return;

    root.addEventListener("click", function (ev) {
      var el = ev.target.closest("[data-action]");
      if (!el) return;
      var action = el.getAttribute("data-action");

      if (action === "set-tab") {
        ui.mobileNavOpen = false;
        NS.store.updateSettings({ activeTab: el.getAttribute("data-tab") });
      } else if (action === "select-part") {
        ui.mobileNavOpen = false;
        NS.store.updateSettings({ activePart: el.getAttribute("data-part"), activeTab: "workspace" });
      } else if (action === "toggle-theme") {
        var cur = NS.store.getState().settings.theme;
        NS.store.updateSettings({ theme: cur === "dark" ? "light" : "dark" });
      } else if (action === "toggle-mobile-nav") {
        ui.mobileNavOpen = !ui.mobileNavOpen;
        render();
      } else if (action === "set-filter") {
        ui.filter = el.getAttribute("data-filter");
        render();
      } else if (action === "set-cs-filter") {
        ui.csFilter = el.getAttribute("data-filter");
        render();
      } else if (action === "toggle-zp") {
        var zpId = el.getAttribute("data-zp");
        ui.collapsedZps[zpId] = !ui.collapsedZps[zpId];
        render();
      } else if (action === "toggle-drawer") {
        var tId = el.getAttribute("data-task");
        ui.openDrawers[tId] = !ui.openDrawers[tId];
        render();
      } else if (action === "toggle-note") {
        var nId = el.getAttribute("data-task");
        ui.openNotes[nId] = !ui.openNotes[nId];
        render();
      } else if (action === "toggle-flag") {
        NS.store.toggleFlag(el.getAttribute("data-task"));
      } else if (action === "mark-task-videos") {
        var taskId = el.getAttribute("data-task");
        var val = el.getAttribute("data-val") === "1";
        var ids = [];
        PART_KEYS.forEach(function (k) {
          NS.parts[k].zps.forEach(function (zp) {
            zp.tasks.forEach(function (t) {
              if (t.id === taskId) {
                (t.videos || []).forEach(function (v) {
                  ids.push(v.id);
                });
              }
            });
          });
        });
        NS.store.markTaskVideos(ids, val);
      } else if (action === "set-lab") {
        ui.labMode = el.getAttribute("data-lab");
        render();
      } else if (action === "matrix-preset") {
        var pr = el.getAttribute("data-preset");
        if (pr === "rot") ui.labParams.matrix = { a: 0.7, b: -0.7, c: 0.7, d: 0.7 };
        else if (pr === "shear") ui.labParams.matrix = { a: 1, b: 1.2, c: 0, d: 1 };
        else if (pr === "proj") ui.labParams.matrix = { a: 1, b: 0, c: 0, d: 0 };
        else ui.labParams.matrix = { a: 1.5, b: 0.6, c: 0.6, d: 1.2 };
        render();
      } else if (action === "export-json") {
        var blob = new Blob([NS.store.exportJSON()], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "hm4mint_3b_backup.json";
        a.click();
        URL.revokeObjectURL(url);
        ui.toast = "Backup exportiert.";
        render();
      } else if (action === "ask-reset") {
        ui.confirmReset = true;
        render();
      } else if (action === "cancel-reset") {
        ui.confirmReset = false;
        render();
      } else if (action === "confirm-reset") {
        ui.confirmReset = false;
        ui.toast = "Fortschritt zurückgesetzt.";
        NS.store.resetProgress(true);
      } else if (action === "sync-connect") {
        var tokEl = document.getElementById("sync-token-input");
        if (NS.sync) NS.sync.connect(tokEl ? tokEl.value : "");
      } else if (action === "sync-now") {
        if (NS.sync) NS.sync.syncNow();
      } else if (action === "sync-disconnect") {
        if (NS.sync) NS.sync.disconnect();
      }
    });

    root.addEventListener("change", function (ev) {
      var el = ev.target;
      var action = el.getAttribute("data-action");
      if (!action) return;

      if (action === "toggle-task") {
        NS.store.toggleTask(el.getAttribute("data-task"), el.checked);
      } else if (action === "toggle-video") {
        NS.store.toggleVideo(el.getAttribute("data-video"), el.checked);
      } else if (action === "toggle-cs") {
        NS.store.toggleCheatsheetBox(el.getAttribute("data-box"));
      } else if (action === "set-date") {
        var patch = {};
        patch[el.getAttribute("data-field")] = el.value;
        NS.store.updateSettings(patch);
      } else if (action === "import-json") {
        var file = el.files && el.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          var res = NS.store.importJSON(String(reader.result || ""));
          ui.toast = res.ok ? "Backup importiert." : res.error;
          render();
        };
        reader.readAsText(file);
      } else if (action === "lab-param" && el.tagName === "SELECT") {
        ui.labParams[el.getAttribute("data-lab")][el.getAttribute("data-key")] = el.value;
        render();
      }
    });

    root.addEventListener("input", function (ev) {
      var el = ev.target;
      var action = el.getAttribute("data-action");
      if (!action) return;

      if (action === "search-workspace") {
        ui.search = el.value;
        var pos = el.selectionStart;
        render();
        var input = document.getElementById("workspace-search");
        if (input) {
          input.focus();
          if (typeof pos === "number") input.setSelectionRange(pos, pos);
        }
      } else if (action === "search-cs") {
        ui.csSearch = el.value;
        render();
      } else if (action === "edit-note") {
        NS.store.setNote(el.getAttribute("data-task"), el.value);
      } else if (action === "lab-param" && el.type === "range") {
        var lab = el.getAttribute("data-lab");
        var key = el.getAttribute("data-key");
        ui.labParams[lab][key] = Number(el.value);
        var valEl = document.getElementById("val-" + lab + "-" + key);
        if (valEl) valEl.textContent = el.value;
        paintActiveLab();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "/" && !/INPUT|TEXTAREA|SELECT/.test((ev.target && ev.target.tagName) || "")) {
        var s = document.getElementById("workspace-search");
        if (s) {
          ev.preventDefault();
          s.focus();
        }
      }
    });

    global.addEventListener("resize", function () {
      if (NS.store.getState().settings.activeTab === "lab") {
        paintActiveLab();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    NS.store.subscribe(function () {
      render();
      if (NS.sync) NS.sync.schedulePush();
    });
    if (NS.sync) {
      NS.sync.subscribe(render);
      if (NS.sync.getStatus().connected) {
        NS.sync.syncNow();
      }
    }
    bindEvents();
    render();
  });
})(window);
